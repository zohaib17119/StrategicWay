import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./styles.module.scss";
import { useAuth } from "src/hooks/useAuth";
import VideoSection, { SummaryPoint, SessionStatusIndicator } from "./VideoSection";
import TabsComponent from "./TabsComponent";
import EquationPanel, { EquationItem } from "./EquationPanel";
import QuestionPopup from "./QuestionPopup";
import { toast } from "react-toastify";
import "katex/dist/katex.min.css";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskMode, TaskType, VoiceEmotion } from "@heygen/streaming-avatar";
import { createClient, DeepgramClient, LiveClient, LiveTranscriptionEvent, LiveTranscriptionEvents } from "@deepgram/sdk";
import InteractiveTutorAIService, { Session, Message, Notes, Equation } from "src/Services/interactiveTutorAI.service";
import instance from "src/Services/http.service";
import SocketService from "src/Services/socket.service";
import ConfirmationModal from "src/components/Modals/ConfirmationModal";

import Heading from 'src/components/common/Heading';
const AvatarIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/RobiAiLogo.png";

const TARGET_SAMPLE_RATE = 16000;
const FINAL_TRANSCRIPT_DEBOUNCE_MS = 1000;

const downsampleBuffer = (input: Float32Array, inputSampleRate: number, targetSampleRate: number): Float32Array => {
  if (!inputSampleRate || !targetSampleRate || inputSampleRate <= targetSampleRate) {
    return input;
  }

  const sampleRateRatio = inputSampleRate / targetSampleRate;
  const newLength = Math.round(input.length / sampleRateRatio);
  const result = new Float32Array(newLength);
  let offsetResult = 0;
  let offsetInput = 0;

  while (offsetResult < newLength) {
    const nextOffsetInput = Math.round((offsetResult + 1) * sampleRateRatio);
    let accum = 0;
    let count = 0;
    for (let i = offsetInput; i < nextOffsetInput && i < input.length; i += 1) {
      accum += input[i];
      count += 1;
    }
    result[offsetResult] = count > 0 ? accum / count : 0;
    offsetResult += 1;
    offsetInput = nextOffsetInput;
  }
  return result;
};

const floatTo16BitPCM = (input: Float32Array): ArrayBuffer => {
  const buffer = new ArrayBuffer(input.length * 2);
  const view = new DataView(buffer);
  input.forEach((sample, index) => {
    const clamped = Math.max(-1, Math.min(1, sample));
    view.setInt16(index * 2, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
  });
  return buffer;
};

// NOTE: Shuffle logic moved to backend (Python LLM server)
// Options are now shuffled server-side before being sent to frontend

const InteractiveTutorAI = () => {
  //@ts-ignore
  const { ThemeSettings, user } = useAuth();
  const [equationsVisible, setEquationsVisible] = useState(true);
  const [equationsExpanded, setEquationsExpanded] = useState(false);

  // Session Management
  const [sessions, setSessions] = useState<Session[]>([]);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [sessionsLoading, setSessionsLoading] = useState(false);
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionLoading, setSessionLoading] = useState(false);
  
  // Confirmation modal state
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingSessionAction, setPendingSessionAction] = useState<{
    type: 'select' | 'unselect';
    session: Session | null;
  } | null>(null);

  // HeyGen
  const avatarRef = useRef<StreamingAvatar | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const avatarTalkingRef = useRef(false);
  const lastAvatarStopTsRef = useRef(0);
  const SPEAK_COOLDOWN_MS = 700;

  // Ref to track current selected session (to avoid stale closures in socket listeners)
  const selectedSessionRef = useRef<Session | null>(null);
  
  // Sync selectedSession to ref (to avoid stale closures in socket listeners)
  useEffect(() => {
    selectedSessionRef.current = selectedSession;
  }, [selectedSession]);
  
  // Deepgram
  const deepgramClientRef = useRef<DeepgramClient | null>(null);
  const deepgramLiveRef = useRef<LiveClient | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const audioProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const audioSilenceGainRef = useRef<GainNode | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [transcriptText, setTranscriptText] = useState("");
  const [isAiResponding, setIsAiResponding] = useState(false); // Track AI response generation
  const isAiRespondingRef = useRef(false); // Ref for real-time tracking (avoid closure issues)
  const pendingFinalTranscriptRef = useRef<string | null>(null);
  const pendingFinalTimerRef = useRef<number | null>(null);
  const pendingSpeechChunksRef = useRef<string[]>([]);
  const activeSendControllerRef = useRef<AbortController | null>(null);

  // Streaming response accumulation for HeyGen
  const streamingResponseRef = useRef<Map<string, string>>(new Map()); // messageId -> accumulated text
  const hasStartedSpeakingRef = useRef<Map<string, boolean>>(new Map()); // messageId -> has started
  const streamCompleteTimerRef = useRef<Map<string, number>>(new Map()); // messageId -> stream complete timer (fallback)
  const STREAM_COMPLETE_WAIT_MS = 2500; // Fallback timeout (increased to 2.5s, primary detection via socket event)
  const MIN_CHARS_FOR_SPEAK = 10; // Minimum characters before speaking (to avoid speaking empty responses)
  
  // Sequential speaking queue for HeyGen (to ensure chunks are spoken in order)
  const speakQueueRef = useRef<Array<{ messageId: string; text: string }>>([]);
  const isProcessingQueueRef = useRef(false);

  // Session status tracking
  type SessionStatus = SessionStatusIndicator;
  const [sessionStatus, setSessionStatus] = useState<SessionStatus>('idle');
  const sessionStatusRef = useRef<SessionStatus>('idle');
  const statusFlagsRef = useRef({
    userSpeaking: false,
    tutorSpeaking: false,
    awaitingResponse: false,
  });

  const recomputeSessionStatus = useCallback(() => {
    const flags = statusFlagsRef.current;
    let nextStatus: SessionStatus = 'idle';

    if (flags.userSpeaking) {
      nextStatus = 'student-speaking';
    } else if (flags.tutorSpeaking) {
      nextStatus = 'tutor-speaking';
    } else if (flags.awaitingResponse) {
      nextStatus = 'awaiting-response';
    }

    if (sessionStatusRef.current !== nextStatus) {
      sessionStatusRef.current = nextStatus;
      setSessionStatus(nextStatus);
    }
  }, []);

  const setStatusFlag = useCallback(
    (flag: 'userSpeaking' | 'tutorSpeaking' | 'awaitingResponse', value: boolean) => {
      if (statusFlagsRef.current[flag] === value) return;
      statusFlagsRef.current[flag] = value;
      recomputeSessionStatus();
    },
    [recomputeSessionStatus]
  );

  const resetStatusFlags = useCallback(() => {
    statusFlagsRef.current.userSpeaking = false;
    statusFlagsRef.current.tutorSpeaking = false;
    statusFlagsRef.current.awaitingResponse = false;
    sessionStatusRef.current = 'idle';
    setSessionStatus('idle');
  }, []);

  // Data
  const [messages, setMessages] = useState<Message[]>([]);
  const [notes, setNotes] = useState<Notes | null>(null);
  const [notesLoading, setNotesLoading] = useState(false);
  const [progress, setProgress] = useState<any>(null);
  const [progressLoading, setProgressLoading] = useState(false);
  const [equations, setEquations] = useState<Equation[]>([]);
  const [summaryPoints, setSummaryPoints] = useState<SummaryPoint[]>([]);
  const [querySummaries, setQuerySummaries] = useState<any[]>([]);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [problemInput, setProblemInput] = useState<string>('');
  
  // Question popup state
  const [currentQuestion, setCurrentQuestion] = useState<{
    question: string;
    options: string[];
    correctAnswerIndex: number;
    explanation: string;
    messageId: string;
  } | null>(null);
  const currentQuestionRef = useRef<typeof currentQuestion>(null);
  useEffect(() => {
    currentQuestionRef.current = currentQuestion;
  }, [currentQuestion]);
  
  // Equation steps state
  const [currentEquationSteps, setCurrentEquationSteps] = useState<{
    title: string;
    steps: Array<{ label: string; latex: string }>;
    messageId: string;
  } | null>(null);

  const tutorTheme = ThemeSettings?.tutor_ai ?? null;

  const avatarPoster = tutorTheme?.videoPoster ?? tutorTheme?.avatar_image_url ?? null;
  const poseId = tutorTheme?.pose_id ?? tutorTheme?.avatar_id ?? "322e620d805b4706a6ff99d8ceabd37f";
  const avatarDisplayName = tutorTheme?.name ?? "Booker";

  // Fetch sessions on mount
  useEffect(() => {
    fetchSessions();
  }, [resetStatusFlags]);

  // Socket listeners
  useEffect(() => {
    const socket = SocketService.connect();

    // Listen for transcript updates (streaming chunks)
    const handleTranscript = (data: any) => {
      // Get current selected session ID from ref (avoid stale closure)
      const currentSessionId = selectedSessionRef.current?.sessionId;
      
      // Check session match (both user and assistant messages)
      const sessionMatch = data.sessionId === currentSessionId;
      
      if (sessionMatch) {
        // Handle both user and assistant messages
        const messageId = data.messageId;
        const role = data.role || 'user';
        
        // For assistant messages, accumulate streaming chunks
        if (role === 'assistant') {
          const chunk = data.content || '';

          // Accumulate streaming chunks
          const currentText = streamingResponseRef.current.get(messageId) || '';
          const newText = currentText + chunk;
          streamingResponseRef.current.set(messageId, newText);
          
          // Count chunks for this messageId
          const chunkCountKey = `chunkCount_${messageId}`;
          const currentChunkCount = parseInt(sessionStorage.getItem(chunkCountKey) || '0') + 1;
          sessionStorage.setItem(chunkCountKey, currentChunkCount.toString());
          
          console.log(`[Chunk #${currentChunkCount}] MsgId: ${messageId.substring(0, 8)}... | ChunkLen: ${chunk.length} | TotalLen: ${newText.length} | Preview: "${newText.substring(newText.length - 50)}..."`);

          // Update messages state (for transcript display)
          setMessages((prev) => {
            const prevArray = Array.isArray(prev) ? prev : [];
            const existingIndex = prevArray.findIndex((m) => m.messageId === messageId);
            
            if (existingIndex >= 0) {
              // Update existing message
              const updated = [...prevArray];
              updated[existingIndex] = {
                ...updated[existingIndex],
                content: newText,
              };
              return updated;
            } else {
              // Add new message
              return [...prevArray, {
                _id: messageId,
                messageId: messageId,
                sessionId: data.sessionId,
                role: data.role,
                content: newText,
                timestamp: data.timestamp || new Date().toISOString(),
              }];
            }
          });

          // Reset stream complete timer (new chunk arrived)
          const existingCompleteTimer = streamCompleteTimerRef.current.get(messageId);
          if (existingCompleteTimer) {
            clearTimeout(existingCompleteTimer);
            streamCompleteTimerRef.current.delete(messageId);
          }

          // Queue chunk for immediate speaking (real-time streaming)
          if (chunk.trim().length > 0) {
            queueChunkForSpeaking(messageId, chunk);
          }
          
          // Also schedule stream complete check (fallback)
          scheduleStreamCompleteSpeak(messageId);
        } else {
          // For user messages, add directly to messages state
          const content = data.content || '';
          if (content.trim()) {
            setMessages((prev) => {
              const prevArray = Array.isArray(prev) ? prev : [];
              const existingIndex = prevArray.findIndex((m) => m.messageId === messageId);
              
              if (existingIndex >= 0) {
                // Update existing message
                const updated = [...prevArray];
                updated[existingIndex] = {
                  ...updated[existingIndex],
                  content: content,
                };
                return updated;
              } else {
                // Add new message
                return [...prevArray, {
                  _id: messageId,
                  messageId: messageId,
                  sessionId: data.sessionId,
                  role: role,
                  content: content,
                  timestamp: data.timestamp || new Date().toISOString(),
                }];
              }
            });
          }
        }
      }
    };

    // Function to schedule speaking when stream is complete (no new chunks for a while)
    const scheduleStreamCompleteSpeak = (messageId: string) => {
      // Clear existing complete timer
      const existingTimer = streamCompleteTimerRef.current.get(messageId);
      if (existingTimer) {
        clearTimeout(existingTimer);
      }

      // Set timer to wait for stream completion (fallback)
      const timer = window.setTimeout(() => {
        const accumulatedText = streamingResponseRef.current.get(messageId) || '';
        const hasStarted = hasStartedSpeakingRef.current.get(messageId) || false;
        
        // Reset AI responding state (fallback in case stream-complete event missed)
        setIsAiResponding(false);
        isAiRespondingRef.current = false;
        setStatusFlag('awaitingResponse', false);
        
        // Stream complete - chunks should already be in queue or spoken
        // This is just a fallback safety check
        if (accumulatedText.trim().length > 0) {
          const chunkCount = parseInt(sessionStorage.getItem(`chunkCount_${messageId}`) || '0');
          console.log(`[Stream Complete - Fallback] MsgId: ${messageId.substring(0, 8)}... | Total chunks: ${chunkCount} | Final length: ${accumulatedText.length} chars`);
          
          // Cleanup chunk count
          sessionStorage.removeItem(`chunkCount_${messageId}`);
        }
        
        streamCompleteTimerRef.current.delete(messageId);
      }, STREAM_COMPLETE_WAIT_MS);

      streamCompleteTimerRef.current.set(messageId, timer);
    };

    // Queue chunk for sequential speaking
    const queueChunkForSpeaking = (messageId: string, chunk: string) => {
      if (!chunk.trim()) return;
      
      // Add to queue
      speakQueueRef.current.push({ messageId, text: chunk });
      
      // Start processing queue if not already processing
      if (!isProcessingQueueRef.current) {
        processSpeakQueue();
      }
    };
    
    // Process speak queue sequentially
    const processSpeakQueue = async () => {
      if (isProcessingQueueRef.current || !avatarRef.current) {
        return;
      }
      
      isProcessingQueueRef.current = true;
      
      while (speakQueueRef.current.length > 0 && avatarRef.current) {
        // Check if queue was cleared (interrupted)
        if (speakQueueRef.current.length === 0) {
          break;
        }
        
        const item = speakQueueRef.current.shift();
        if (!item) break;
        
        const { messageId, text } = item;
        
        // Check cooldown
        const now = Date.now();
        if (avatarTalkingRef.current) {
          const delay = Math.max(0, SPEAK_COOLDOWN_MS - (now - lastAvatarStopTsRef.current));
          if (delay > 0) {
            await new Promise(resolve => setTimeout(resolve, delay));
          }
        } else if (now - lastAvatarStopTsRef.current < SPEAK_COOLDOWN_MS) {
          const delay = SPEAK_COOLDOWN_MS - (now - lastAvatarStopTsRef.current);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
        
        // Speak the chunk
        try {
          console.log(`[HeyGen Queue] Speaking chunk | Length: ${text.length} chars | Preview: "${text.substring(0, 50)}..."`);
          
          await avatarRef.current.speak({
            text: text.trim(),
            task_type: TaskType.REPEAT,
            taskMode: TaskMode.SYNC,
          });
          
          lastAvatarStopTsRef.current = Date.now();
          console.log(`[HeyGen Queue] ✓ Chunk spoken successfully`);
        } catch (error) {
          console.error('[HeyGen Queue] ✗ Failed to speak chunk:', error);
          // If error is due to interruption, break the loop
          if (error?.message?.includes('interrupt') || error?.message?.includes('cancel')) {
            console.log('[HeyGen Queue] Speaking was interrupted, stopping queue processing');
            break;
          }
        }
      }
      
      isProcessingQueueRef.current = false;
    };
    
    // Function to speak complete text via HeyGen (for stream complete fallback)
    const speakInitialText = (messageId: string, text: string) => {
      if (!avatarRef.current || !text.trim()) {
        return;
      }

      // Prevent multiple calls for same message
      if (hasStartedSpeakingRef.current.get(messageId)) {
        console.log('[HeyGen] Already started speaking this message, skipping duplicate call');
        return;
      }

      const now = Date.now();
      const textToSpeak = text.trim();
      
      // Mark as started immediately to prevent duplicate calls
      hasStartedSpeakingRef.current.set(messageId, true);
      
      // Helper function to actually speak
      const doSpeak = async () => {
        if (!avatarRef.current) return;
        
        console.log(`[HeyGen] Starting to speak | Length: ${textToSpeak.length} chars | Preview: "${textToSpeak.substring(0, 80)}..."`);
        
        try {
          await avatarRef.current.speak({
            text: textToSpeak,
            task_type: TaskType.REPEAT,
            taskMode: TaskMode.SYNC,
          });
          console.log('[HeyGen] ✓ Successfully completed speaking');
        } catch (error) {
          console.error('[HeyGen] ✗ Failed to speak:', error);
          // Reset on error so it can retry if needed
          hasStartedSpeakingRef.current.set(messageId, false);
        }
      };
      
      // Respect cooldown period between speaks
      if (avatarTalkingRef.current) {
        const delay = Math.max(0, SPEAK_COOLDOWN_MS - (now - lastAvatarStopTsRef.current));
        if (delay > 0) {
          console.log(`[HeyGen] Avatar is talking, waiting ${delay}ms before speaking...`);
        }
        setTimeout(doSpeak, delay);
      } else {
        if (now - lastAvatarStopTsRef.current < SPEAK_COOLDOWN_MS) {
          const delay = SPEAK_COOLDOWN_MS - (now - lastAvatarStopTsRef.current);
          console.log(`[HeyGen] Respecting cooldown, waiting ${delay}ms before speaking...`);
          setTimeout(doSpeak, delay);
        } else {
          doSpeak();
        }
      }
    };

    // Listen for summary updates
    const handleSummary = (data: any) => {
      const currentSessionId = selectedSessionRef.current?.sessionId;
      if (data.sessionId === currentSessionId && data.summary) {
        const equations = data.equations || [];
        const hasEquations = equations.length > 0;
        
        // Add new summary point for this message
        setSummaryPoints((prev) => {
          const newPoint: SummaryPoint = {
            id: data.messageId || `summary-${Date.now()}`,
            title: `Interaction ${prev.length + 1}`,
            detail: data.summary,
            equations: equations,
          };
          // Add to beginning of array (most recent first)
          return [newPoint, ...prev];
        });

        // Auto-open EquationPanel if equations exist
        if (hasEquations) {
          // Convert summary equations to EquationItem format
          const equationItems: EquationItem[] = equations.map((eq: any, index: number) => ({
            id: `${data.messageId || `eq-${Date.now()}`}-${index}`,
            latex: eq.latex || '',
            context: eq.context || '',
            imageUrl: undefined, // Will be fetched
          }));

          // Open equation panel and show these equations
          setEquationsVisible(true);
          setEquationsExpanded(false);
          setEquationsLoading(true);

          // Fetch images for equations and then display
          Promise.all(
            equationItems.map(async (eq) => {
              if (!eq.latex || !eq.latex.trim()) return eq;
              const imageUrl = await getEquationImage(eq.latex);
              return { ...eq, imageUrl };
            })
          ).then((equationsWithImages) => {
            setDisplayEquations(equationsWithImages);
            setEquationsLoading(false);
            
            // Trigger auto-scroll after a small delay (to ensure DOM is updated)
            setTimeout(() => {
              triggerEquationAutoScroll();
            }, 300);
          }).catch((error) => {
            console.error('Failed to load equation images', error);
            setDisplayEquations(equationItems);
            setEquationsLoading(false);
            setTimeout(() => {
              triggerEquationAutoScroll();
            }, 300);
          });
        }
      }
    };

    // Listen for stream complete event (reliable completion detection)
    const handleStreamComplete = (data: any) => {
      const currentSessionId = selectedSessionRef.current?.sessionId;
      if (data.sessionId === currentSessionId && data.messageId) {
        const messageId = data.messageId;
        const accumulatedText = streamingResponseRef.current.get(messageId) || '';
        
        // Reset AI responding state
        setIsAiResponding(false);
        isAiRespondingRef.current = false;
        setStatusFlag('awaitingResponse', false);
        
        if (accumulatedText.trim().length > 0) {
          const chunkCount = parseInt(sessionStorage.getItem(`chunkCount_${messageId}`) || '0');
          console.log(`[Stream Complete Event] MsgId: ${messageId.substring(0, 8)}... | Total chunks: ${chunkCount} | Final length: ${accumulatedText.length} chars | Speaking now...`);
          
          // Clear any existing timeout for this message
          const existingTimer = streamCompleteTimerRef.current.get(messageId);
          if (existingTimer) {
            clearTimeout(existingTimer);
            streamCompleteTimerRef.current.delete(messageId);
          }
          
          // Speak the complete accumulated text
          const hasStarted = hasStartedSpeakingRef.current.get(messageId) || false;
          if (!hasStarted) {
            speakInitialText(messageId, accumulatedText);
          } else {
            // Force speak if somehow already marked as started
            hasStartedSpeakingRef.current.set(messageId, false);
            speakInitialText(messageId, accumulatedText);
          }
          
          // Cleanup
          sessionStorage.removeItem(`chunkCount_${messageId}`);
        }
      }
    };

    // Listen for question popup events
    const handleQuestionPopup = (data: any) => {
      const currentSessionId = selectedSessionRef.current?.sessionId;
      if (data.sessionId === currentSessionId) {
        // Options are already shuffled by backend, no need to shuffle here
        setCurrentQuestion({
          question: data.question || '',
          options: data.options || [],
          correctAnswerIndex: data.correctAnswerIndex || 0,
          explanation: data.explanation || '',
          messageId: data.messageId || '',
        });
      }
    };

    // Listen for equation steps events
    const handleEquationSteps = (data: any) => {
      const currentSessionId = selectedSessionRef.current?.sessionId;
      if (data.sessionId === currentSessionId) {
        setCurrentEquationSteps({
          title: data.title || '',
          steps: data.steps || [],
          messageId: data.messageId || '',
        });
        
        // Also add to equations list
        if (data.steps && data.steps.length > 0) {
          const equationItem: Equation = {
            _id: data.messageId || `eq_${Date.now()}`,
            sessionId: data.sessionId,
            latex: data.steps.map((step: any) => step.latex).join('\n'),
            context: data.title || '',
            createdAt: new Date().toISOString(),
          };
          setEquations((prev) => [...prev, equationItem]);
        }
      }
    };

      socket.on('interactive-tutor-ai:transcript', handleTranscript);
      socket.on('interactive-tutor-ai:summary', handleSummary);
      socket.on('interactive-tutor-ai:stream-complete', handleStreamComplete);
      socket.on('interactive-tutor-ai:question-popup', handleQuestionPopup);
      socket.on('interactive-tutor-ai:equation-steps', handleEquationSteps);
      
      // Listen for progress updates
      const handleProgressUpdate = (data: any) => {
        const currentSessionId = selectedSessionRef.current?.sessionId;
        if (data.sessionId === currentSessionId) {
          // Refresh progress when step is completed
          if (selectedSessionRef.current) {
            InteractiveTutorAIService.getProgress(selectedSessionRef.current.sessionId)
              .then((res) => setProgress(res.data.data))
              .catch((err) => console.error('Failed to refresh progress', err));
          }
        }
      };
      socket.on('interactive-tutor-ai:step-completed', handleProgressUpdate);

      return () => {
        socket.off('interactive-tutor-ai:transcript', handleTranscript);
        socket.off('interactive-tutor-ai:summary', handleSummary);
        socket.off('interactive-tutor-ai:stream-complete', handleStreamComplete);
        socket.off('interactive-tutor-ai:question-popup', handleQuestionPopup);
        socket.off('interactive-tutor-ai:equation-steps', handleEquationSteps);
        socket.off('interactive-tutor-ai:step-completed', handleProgressUpdate);
      };
  }, []); // ✅ Empty deps - register listeners only once on mount

  // Fetch sessions
  const fetchSessions = useCallback(async () => {
    try {
      setSessionsLoading(true);
      const response = await InteractiveTutorAIService.getSessions({ page: 1, limit: 20 });
      setSessions(response.data.data.sessions);
    } catch (error: any) {
      console.error('Failed to fetch sessions', error);
      toast.error(error?.response?.data?.message || 'Failed to load sessions');
    } finally {
      setSessionsLoading(false);
    }
  }, []);

  // Create new session
  const createSession = useCallback(async () => {
    try {
      setSessionLoading(true);
      const response = await InteractiveTutorAIService.createSession({
        avatarConfig: {
          avatarName: avatarDisplayName,
          poseId: poseId || undefined,
          posterUrl: avatarPoster || undefined,
        },
      });
      const newSession = response.data.data;
      setSessions((prev) => [newSession, ...prev]);
      setSelectedSession(newSession);
      // Reset data for new session
      setMessages([]);
      setNotes(null);
      setEquations([]);
      toast.success('New session created');
    } catch (error: any) {
      console.error('Failed to create session', error);
      toast.error(error?.response?.data?.message || 'Failed to create session');
    } finally {
      setSessionLoading(false);
    }
  }, [avatarDisplayName, poseId, avatarPoster]);

  // Internal function to actually perform session selection/unselection
  const performSessionAction = useCallback(async (session: Session | null) => {
    if (!session) {
      // Unselect session
      setSelectedSession(null);
      setMessages([]);
      setNotes(null);
      setEquations([]);
      setSummaryPoints([]);
      setQuerySummaries([]);
      setProblemInput('');
      resetStatusFlags();
      return;
    }
    
    setSelectedSession(session);
    // Set loading state
    setSummaryLoading(true);
    setNotesLoading(true);
    setProgressLoading(true);
    // Reset data first
    setMessages([]);
    setNotes(null);
    setEquations([]);
    setSummaryPoints([]);
    setQuerySummaries([]);
    // Set problem input from session - IMPORTANT: Set this BEFORE loading data
    // This ensures the input field shows the initial problem immediately
    const initialProblem = session.initialProblem || '';
    setProblemInput(initialProblem);
    console.log('[InteractiveTutorAI] Session selected, setting initialProblem:', initialProblem);
    // Load session data
    try {
      const [messagesRes, notesRes, equationsRes, progressRes] = await Promise.all([
        InteractiveTutorAIService.getMessages(session.sessionId, 1, 10000), // Fetch all messages (high limit)
        InteractiveTutorAIService.getNotes(session.sessionId),
        InteractiveTutorAIService.getEquations(session.sessionId),
        InteractiveTutorAIService.getProgress(session.sessionId).catch(() => ({ data: { data: null } })),
      ]);
      // Backend returns { messages, total, page, limit } - extract messages array
      const messagesData = messagesRes.data.data as any;
      const messageArray = messagesData?.messages || messagesData || [];
      const actualMessages = Array.isArray(messageArray) ? messageArray : [];
      
      console.log('Session messages loaded:', {
        totalMessages: actualMessages.length,
        messages: actualMessages
      });
      
      const formattedMessages = actualMessages.map((msg: any) => ({
        _id: msg._id || msg.messageId,
        messageId: msg.messageId || msg._id,
        sessionId: msg.sessionId || session.sessionId,
        role: msg.role || 'user',
        content: msg.content || '',
        timestamp: msg.timestamp || msg.createdAt || new Date().toISOString(),
        metadata: msg.metadata || {},
      }));
      setMessages(formattedMessages);
      setNotes(notesRes.data.data || null);
      setNotesLoading(false);
      setEquations(Array.isArray(equationsRes.data.data) ? equationsRes.data.data : []);
      setProgress(progressRes.data.data || null);
      setProgressLoading(false);
      
      // Build query summaries from messages
      const summaries: any[] = [];
      for (let i = 0; i < formattedMessages.length; i += 2) {
        if (formattedMessages[i] && formattedMessages[i + 1]) {
          summaries.push({
            id: formattedMessages[i].messageId,
            question: formattedMessages[i].content,
            response: formattedMessages[i + 1].content,
            timestamp: new Date(formattedMessages[i].timestamp).toLocaleTimeString(),
          });
        }
      }
      setQuerySummaries(summaries);
      
      // Load summary points from messages metadata
      const summaryPointsFromMessages: SummaryPoint[] = [];
      formattedMessages.forEach((msg: any, index: number) => {
        if (msg.role === 'assistant' && msg.metadata?.summary) {
          summaryPointsFromMessages.push({
            id: msg.messageId || `summary-${index}`,
            title: `Interaction ${summaryPointsFromMessages.length + 1}`,
            detail: msg.metadata.summary,
            equations: msg.metadata.equations || [],
          });
        }
      });
      // Reverse to show most recent first
      setSummaryPoints(summaryPointsFromMessages.reverse());
    } catch (error: any) {
      console.error('Failed to load session data', error);
      toast.error('Failed to load session data');
      setNotesLoading(false);
      setProgressLoading(false);
      // Set empty arrays on error
      setMessages([]);
      setNotes(null);
      setEquations([]);
      setQuerySummaries([]);
      setSummaryPoints([]);
    } finally {
      setSummaryLoading(false);
    }
  }, []);

  // Select session (with confirmation if session is active)
  const selectSession = useCallback(async (session: Session | null) => {
    // If session is active, show confirmation modal
    if (sessionActive) {
      setPendingSessionAction({
        type: session ? 'select' : 'unselect',
        session: session,
      });
      setShowConfirmModal(true);
      return;
    }
    
    // If no active session, proceed directly
    await performSessionAction(session);
  }, [sessionActive, performSessionAction]);

  // Refresh transcript (reload messages for current session)
  const refreshTranscript = useCallback(async () => {
    if (!selectedSession) {
      toast.warning("Please select a session first");
      return;
    }
    
    try {
      // Reload messages for current session (fetch all messages)
      const messagesRes = await InteractiveTutorAIService.getMessages(selectedSession.sessionId, 1, 10000);
      const messagesData = messagesRes.data.data as any;
      const messageArray = messagesData?.messages || messagesData || [];
      const actualMessages = Array.isArray(messageArray) ? messageArray : [];
      
      const formattedMessages = actualMessages.map((msg: any) => ({
        _id: msg._id || msg.messageId,
        messageId: msg.messageId || msg._id,
        sessionId: msg.sessionId || selectedSession.sessionId,
        role: msg.role || 'user',
        content: msg.content || '',
        timestamp: msg.timestamp || msg.createdAt || new Date().toISOString(),
        metadata: msg.metadata || {},
      }));
      
      setMessages(formattedMessages);
      
      // Update query summaries
      const summaries: any[] = [];
      for (let i = 0; i < formattedMessages.length; i += 2) {
        if (formattedMessages[i] && formattedMessages[i + 1]) {
          summaries.push({
            id: formattedMessages[i].messageId,
            question: formattedMessages[i].content,
            response: formattedMessages[i + 1].content,
            timestamp: new Date(formattedMessages[i].timestamp).toLocaleTimeString(),
          });
        }
      }
      setQuerySummaries(summaries);
      
      // Update summary points
      const summaryPointsFromMessages: SummaryPoint[] = [];
      formattedMessages.forEach((msg: any, index: number) => {
        if (msg.role === 'assistant' && msg.metadata?.summary) {
          summaryPointsFromMessages.push({
            id: msg.messageId || `summary-${index}`,
            title: `Interaction ${summaryPointsFromMessages.length + 1}`,
            detail: msg.metadata.summary,
            equations: msg.metadata.equations || [],
          });
        }
      });
      setSummaryPoints(summaryPointsFromMessages.reverse());
    } catch (error: any) {
      console.error('Failed to refresh transcript', error);
      toast.error('Failed to refresh transcript');
    }
  }, [selectedSession]);

  // Get HeyGen token
  const getHeygenToken = useCallback(async (): Promise<string> => {
    const tokenResp = await instance.get("/heygen/fetchAccesToken");
    return tokenResp?.data?.data || "";
  }, []);


  // Stop Deepgram
  const stopDeepgram = useCallback(() => {
    console.log('[InteractiveTutorAI] Stopping microphone capture');
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch (error) {
          console.error('Failed to stop media track', error);
        }
      });
      mediaStreamRef.current = null;
    }

    if (audioProcessorRef.current) {
      try {
        audioProcessorRef.current.disconnect();
      } catch (error) {
        console.error('Failed to disconnect audio processor', error);
      }
      audioProcessorRef.current.onaudioprocess = null;
      audioProcessorRef.current = null;
    }

    if (audioSourceRef.current) {
      try {
        audioSourceRef.current.disconnect();
      } catch (error) {
        console.error('Failed to disconnect audio source', error);
      }
      audioSourceRef.current = null;
    }

    if (audioSilenceGainRef.current) {
      try {
        audioSilenceGainRef.current.disconnect();
      } catch (error) {
        console.error('Failed to disconnect audio gain node', error);
      }
      audioSilenceGainRef.current = null;
    }

    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (error) {
        console.error('Failed to close audio context', error);
      }
      audioContextRef.current = null;
    }

    if (deepgramLiveRef.current) {
      try {
        deepgramLiveRef.current.requestClose();
      } catch (error) {
        try {
          deepgramLiveRef.current.finish();
        } catch { }
        console.error('Failed to request Deepgram close', error);
      }
      try {
        deepgramLiveRef.current.removeAllListeners();
      } catch { }
      deepgramLiveRef.current = null;
    }

    setIsListening(false);
    setStatusFlag('userSpeaking', false);
    setTranscriptText("");
    if (pendingFinalTimerRef.current) {
      clearTimeout(pendingFinalTimerRef.current);
      pendingFinalTimerRef.current = null;
      pendingFinalTranscriptRef.current = null;
    }
    pendingSpeechChunksRef.current = [];
  }, []);

  // Interrupt HeyGen when user starts speaking
  // Optional: pass currentController to avoid canceling the current/new request
  const interruptHeyGen = useCallback(async (currentController?: AbortController) => {
    console.log('[InteractiveTutorAI] Interrupting HeyGen - user started speaking');
    
    // 1. Stop HeyGen speaking using interrupt() method (if avatar is talking)
    if (avatarRef.current) {
      try {
        await avatarRef.current.interrupt().catch((e) => {
          console.warn('[InteractiveTutorAI] Error calling interrupt():', e);
        });
        console.log('[InteractiveTutorAI] Called avatar.interrupt() to stop current speaking');
      } catch (error) {
        console.error('[InteractiveTutorAI] Error interrupting HeyGen:', error);
      }
    }
    
    // 2. Clear speaking queue (prevent any pending chunks from being spoken)
    speakQueueRef.current = [];
    isProcessingQueueRef.current = false;
    
    // 3. Cancel in-flight API request (but NOT the current/new one if provided)
    if (activeSendControllerRef.current) {
      // Only cancel if it's NOT the current/new controller
      if (!currentController || activeSendControllerRef.current !== currentController) {
        activeSendControllerRef.current.abort();
        console.log('[InteractiveTutorAI] Cancelled previous in-flight API request');
        // Don't set to null if we have a current controller (it will be set by caller)
        if (!currentController) {
          activeSendControllerRef.current = null;
        }
      } else {
        console.log('[InteractiveTutorAI] Skipping cancel - this is the current/new request');
      }
    }
    
    // 4. Clear streaming chunks and state
    streamingResponseRef.current.clear();
    hasStartedSpeakingRef.current.clear();
    
    // 5. Clear all stream complete timers
    streamCompleteTimerRef.current.forEach((timer) => {
      clearTimeout(timer);
    });
    streamCompleteTimerRef.current.clear();
    
    // 6. Reset AI responding state
    setIsAiResponding(false);
    isAiRespondingRef.current = false;
    setStatusFlag('awaitingResponse', false);
    setStatusFlag('tutorSpeaking', false);
    
    // 7. Reset avatar talking state (will be updated by AVATAR_STOP_TALKING event)
    // But we set it here to prevent new chunks from being queued immediately
    avatarTalkingRef.current = false;
    
    console.log('[InteractiveTutorAI] HeyGen interruption complete - ready for new message');
  }, []);

  // Send message to backend
  const handleProblemSubmit = useCallback(async (question: string) => {
    if (!question || !question.trim()) {
      console.warn('[InteractiveTutorAI] handleProblemSubmit called with empty question');
      return;
    }
    
    // Use ref to get current selectedSession (avoid closure issues)
    const currentSession = selectedSessionRef.current;
    
    if (!currentSession) {
      console.error('[InteractiveTutorAI] No session selected, cannot send message', {
        selectedSessionState: selectedSession,
        selectedSessionRef: selectedSessionRef.current,
      });
      toast.error('Please select or create a session first');
      return;
    }
    
    console.log('[InteractiveTutorAI] handleProblemSubmit called with:', {
      question: question.substring(0, 50),
      sessionId: currentSession.sessionId,
    });
    
    // Create new controller
    const controller = new AbortController();
    
    // Cancel any PREVIOUS in-flight request before sending a new one
    const previousController = activeSendControllerRef.current;
    if (previousController) {
      previousController.abort();
      console.log('[InteractiveTutorAI] Cancelled previous API request');
    }
    
    // Set new controller
    activeSendControllerRef.current = controller;
    
    // Note: We do NOT interrupt HeyGen here - interruption only happens when user actually speaks
    // (detected by Deepgram transcript handler). This prevents interruption on clicks/rerenders.

    try {
      setIsAiResponding(true);
      isAiRespondingRef.current = true;
      setStatusFlag('awaitingResponse', true);

      InteractiveTutorAIService.sendMessage(
        currentSession.sessionId,
        {
          message: question,
        },
        { signal: controller.signal }
      )
        .then(() => {
          // After a delay, refresh messages to get final state (optional)
          // Socket events already update messages in real-time
          const sessionToUse = selectedSessionRef.current;
          if (sessionToUse) {
            setTimeout(() => {
              InteractiveTutorAIService.getMessages(sessionToUse.sessionId, 1, 10000)
                .then((messagesRes) => {
                  // Backend returns { messages, total, page, limit } - extract messages array
                  const messagesData = messagesRes.data.data as any;
                  const messageArray = messagesData?.messages || messagesData || [];
                  const actualMessages = Array.isArray(messageArray) ? messageArray : [];
                  
                  // Format messages
                  const formattedMessages = actualMessages.map((msg: any) => ({
                    _id: msg._id || msg.messageId,
                    messageId: msg.messageId || msg._id,
                    sessionId: msg.sessionId || sessionToUse.sessionId,
                    role: msg.role || 'user',
                    content: msg.content || '',
                    timestamp: msg.timestamp || msg.createdAt || new Date().toISOString(),
                    metadata: msg.metadata || {},
                  }));
                  
                  setMessages(formattedMessages);
                })
                .catch((error) => {
                  console.error('Failed to refresh messages', error);
                });
            }, 2000); // Wait 2 seconds after response starts
          }
        })
        .catch((error) => {
          if (error?.code === 'ERR_CANCELED' || error?.name === 'CanceledError') {
            console.log('[InteractiveTutorAI] Previous sendMessage request canceled');
            if (activeSendControllerRef.current === controller) {
              activeSendControllerRef.current = null;
              setIsAiResponding(false);
              isAiRespondingRef.current = false;
              setStatusFlag('awaitingResponse', false);
            }
            return;
          }
          console.error('Failed to send message', error);
          toast.error(error?.response?.data?.message || 'Failed to send message');
          setIsAiResponding(false); // Reset on error
          isAiRespondingRef.current = false;
          setStatusFlag('awaitingResponse', false);
        })
        .finally(() => {
          if (activeSendControllerRef.current === controller) {
            activeSendControllerRef.current = null;
          }
        });

      // Note: HeyGen speaking is now handled by socket event listeners
      // They will accumulate chunks and start speaking as soon as enough text arrives
      // No need to wait for HTTP response
    } catch (error: any) {
      console.error('Failed to send message', error);
      toast.error(error?.response?.data?.message || 'Failed to send message');
      setStatusFlag('awaitingResponse', false);
    }
  }, [interruptHeyGen, setStatusFlag]);


  // Schedule final transcript
  const scheduleFinalTranscript = useCallback(() => {
    pendingFinalTranscriptRef.current = pendingSpeechChunksRef.current.join(' ').replace(/\s+/g, ' ').trim();
    if (pendingFinalTimerRef.current) {
      clearTimeout(pendingFinalTimerRef.current);
    }
    pendingFinalTimerRef.current = window.setTimeout(() => {
      const finalText = pendingFinalTranscriptRef.current ?? '';
      // Use ref to get current selectedSession (avoid closure issues)
      const currentSession = selectedSessionRef.current;
      
      if (finalText && currentSession) {
        console.log('[InteractiveTutorAI] Sending final transcript to API:', {
          text: finalText.substring(0, 50),
          sessionId: currentSession.sessionId,
        });
        if (currentQuestionRef.current) {
          setCurrentQuestion(null);
          currentQuestionRef.current = null;
        }
        handleProblemSubmit(finalText);
        setStatusFlag('userSpeaking', false);
      } else {
        console.warn('[InteractiveTutorAI] Cannot send transcript - missing text or session', {
          hasText: !!finalText,
          hasSession: !!currentSession,
          finalText: finalText?.substring(0, 50),
          sessionId: currentSession?.sessionId,
        });
        setStatusFlag('userSpeaking', false);
      }
      pendingFinalTranscriptRef.current = null;
      pendingFinalTimerRef.current = null;
      pendingSpeechChunksRef.current = [];
      setTranscriptText("");
    }, FINAL_TRANSCRIPT_DEBOUNCE_MS);
  }, [handleProblemSubmit, setStatusFlag]); // Removed selectedSession from deps, using ref instead

  const handleQuestionAnswer = useCallback(async (selectedIndex: number) => {
    const questionData = currentQuestionRef.current;
    if (!questionData) {
      return;
    }

    // Popup submission se pehle HeyGen ko interrupt karo
    try {
      await interruptHeyGen();
    } catch (error) {
      console.warn('[InteractiveTutorAI] Failed to interrupt HeyGen on popup submit', error);
    }

    const optionLabel = String.fromCharCode(65 + selectedIndex);
    const selectedOption = questionData.options?.[selectedIndex] ?? '';
    const isCorrect = selectedIndex === questionData.correctAnswerIndex;
    // Format answer message with correct/incorrect indicator for AI
    const answerMessage = `My answer to the question "${questionData.question}" is option ${optionLabel}: ${selectedOption}. ${isCorrect ? 'This is the correct answer.' : 'This is not the correct answer.'}`;
    setCurrentQuestion(null);
    currentQuestionRef.current = null;

    await handleProblemSubmit(answerMessage);
  }, [handleProblemSubmit, interruptHeyGen]);

  // Get Deepgram client
  const getDeepgramClient = useCallback((): DeepgramClient => {
    if (deepgramClientRef.current) return deepgramClientRef.current;
    const apiKey = import.meta.env.VITE_DEEPGRAM_API_KEY;
    if (!apiKey) {
      throw new Error('Missing VITE_DEEPGRAM_API_KEY value for Deepgram');
    }
    deepgramClientRef.current = createClient(apiKey);
    return deepgramClientRef.current;
  }, []);



  // Start Deepgram
  const startDeepgram = useCallback(async () => {
    console.log('[InteractiveTutorAI] startMic requested');

    if (audioProcessorRef.current || deepgramLiveRef.current) {
      console.log('[InteractiveTutorAI] Microphone already active, ignoring duplicate start');
      return;
    }

    try {
      const AudioContextCtor = (window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) as typeof AudioContext | undefined;
      if (!AudioContextCtor) {
        throw new Error('Web Audio API is not available in this browser');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          channelCount: 1,
        },
      });

      mediaStreamRef.current = stream;
      const audioContext = new AudioContextCtor();
      audioContextRef.current = audioContext;
      if (audioContext.state === 'suspended') {
        await audioContext.resume().catch(() => undefined);
      }

      const actualSampleRate = Math.max(1, Math.floor(audioContext.sampleRate || TARGET_SAMPLE_RATE));
      const effectiveSampleRate = actualSampleRate >= TARGET_SAMPLE_RATE ? TARGET_SAMPLE_RATE : actualSampleRate;

      const client = getDeepgramClient();
      const live = client.listen.live({
        model: 'nova-2',
        language: 'en-US',
        smart_format: true,
        punctuate: true,
        interim_results: true,
        filler_words: false,
        vad_events: true,
        endpointing: 1000,
        encoding: 'linear16',
        sample_rate: effectiveSampleRate,
        channels: 1,
      });

      live.removeAllListeners();
      live.on(LiveTranscriptionEvents.Open, () => {
        console.log('[InteractiveTutorAI] Deepgram socket open');
        setIsListening(true);
      });
      live.on(LiveTranscriptionEvents.Close, (event) => {
        console.log('[InteractiveTutorAI] Deepgram socket closed', {
          code: (event as CloseEvent | undefined)?.code,
          reason: (event as CloseEvent | undefined)?.reason,
        });
        setIsListening(false);
        deepgramLiveRef.current = null;
      });
      live.on(LiveTranscriptionEvents.Error, (event) => {
        console.error('Deepgram live connection error', event);
        toast.error('Speech recognition connection lost. Please try again.');
        stopDeepgram();
      });
      live.on(LiveTranscriptionEvents.Transcript, async (event: LiveTranscriptionEvent) => {
        const alternative = event?.channel?.alternatives?.[0];
        const text = alternative?.transcript?.trim();
        if (!text) return;
        setStatusFlag('userSpeaking', true);
        
        // Interrupt HeyGen if user starts speaking while avatar is talking or AI is responding
        // Use refs for real-time state (avoid closure issues)
        if (avatarTalkingRef.current || isAiRespondingRef.current) {
          console.log('[InteractiveTutorAI] User started speaking while HeyGen is active - interrupting', {
            avatarTalking: avatarTalkingRef.current,
            isAiResponding: isAiRespondingRef.current,
          });
          await interruptHeyGen();
        }
        
        if (event.is_final || event.speech_final || event.from_finalize) {
          console.log('[InteractiveTutorAI] Final transcript received:', text);
          pendingSpeechChunksRef.current.push(text);
          const combined = pendingSpeechChunksRef.current.join(' ').replace(/\s+/g, ' ').trim();
          setTranscriptText(combined);
          console.log('[InteractiveTutorAI] Scheduling final transcript send, combined text:', combined);
          scheduleFinalTranscript();
        } else {
          console.log('[InteractiveTutorAI] Interim transcript', text);
          const combined = [...pendingSpeechChunksRef.current, text].join(' ').replace(/\s+/g, ' ').trim();
          setTranscriptText(combined);
          if (pendingFinalTimerRef.current) {
            clearTimeout(pendingFinalTimerRef.current);
            pendingFinalTimerRef.current = null;
          }
        }
      });
      deepgramLiveRef.current = live;

      const source = audioContext.createMediaStreamSource(stream);
      audioSourceRef.current = source;
      const processor = audioContext.createScriptProcessor(4096, 1, 1);
      audioProcessorRef.current = processor;
      const gainNode = audioContext.createGain();
      gainNode.gain.value = 0;
      audioSilenceGainRef.current = gainNode;

      processor.onaudioprocess = (event) => {
        const connection = deepgramLiveRef.current;
        if (!connection) return;
        const inputBuffer = event.inputBuffer.getChannelData(0);
        const normalized = downsampleBuffer(inputBuffer, actualSampleRate, effectiveSampleRate);
        const pcmBuffer = floatTo16BitPCM(normalized);
        try {
          if (typeof connection.getReadyState === 'function' && connection.getReadyState() !== 1) {
            return;
          }
          connection.send(pcmBuffer);
        } catch (error) {
          console.error('Unable to send audio chunk to Deepgram', error);
        }
      };

      source.connect(processor);
      processor.connect(gainNode);
      gainNode.connect(audioContext.destination);

      setTranscriptText("");
      setIsListening(true);
    } catch (error: any) {
      console.error('Failed to initialize microphone capture', error);
      stopDeepgram();
      if (error.name === "NotAllowedError") {
        toast.error("Microphone permission denied. Please allow microphone access.");
      } else {
        toast.error(error?.message || "Failed to start speech recognition");
      }
    }
  }, [getDeepgramClient, stopDeepgram, scheduleFinalTranscript, selectedSession, handleProblemSubmit, interruptHeyGen, setStatusFlag]);


  // Start HeyGen session
  const startHeygenSession = useCallback(async () => {
    if (sessionActive) return;

    // If no session selected, create a new one first
    let sessionToUse = selectedSession;
    let createdNewSession = false;
    if (!sessionToUse) {
      // Validate problem input before creating session
      const trimmedProblem = problemInput.trim();
      if (!trimmedProblem) {
        toast.error('Please describe the problem first');
        return;
      }

      try {
        setSessionLoading(true);
        const response = await InteractiveTutorAIService.createSession({
          initialProblem: trimmedProblem,
          avatarConfig: {
            avatarName: avatarDisplayName,
            poseId: poseId || undefined,
            posterUrl: avatarPoster || undefined,
          },
        });
        let newSession = response.data.data;
        
        // Backend generates title/description synchronously, but if they're missing, 
        // refresh the session after a short delay to get the updated session
        if (!newSession.title || !newSession.description) {
          // Wait a bit for title/description generation (in case it's still processing)
          setTimeout(async () => {
            try {
              // Fetch the updated session directly
              const refreshResponse = await InteractiveTutorAIService.getSessionById(newSession.sessionId);
              if (refreshResponse.data.data) {
                const updatedSession = refreshResponse.data.data;
                // Update sessions list
                setSessions((prev) => {
                  const existingIndex = prev.findIndex(s => s.sessionId === updatedSession.sessionId);
                  if (existingIndex >= 0) {
                    const updated = [...prev];
                    updated[existingIndex] = updatedSession;
                    return updated;
                  }
                  return [updatedSession, ...prev];
                });
                // Update selected session if it matches
                setSelectedSession((currentSelected) => {
                  if (currentSelected?.sessionId === updatedSession.sessionId) {
                    return updatedSession;
                  }
                  return currentSelected;
                });
              }
            } catch (err) {
              console.error('Failed to refresh session', err);
            }
          }, 2000); // Wait 2 seconds for title/description generation
        }
        
        setSessions((prev) => {
          const existingIndex = prev.findIndex(s => s.sessionId === newSession.sessionId);
          if (existingIndex >= 0) {
            const updated = [...prev];
            updated[existingIndex] = newSession;
            return updated;
          }
          return [newSession, ...prev];
        });
        setSelectedSession(newSession);
        // Immediately update ref to avoid closure issues
        selectedSessionRef.current = newSession;
        sessionToUse = newSession;
        createdNewSession = true;
        // Reset data for new session
        setMessages([]);
        setNotes(null);
        setEquations([]);
        toast.success('New session created');
      } catch (error: any) {
        console.error('Failed to create session', error);
        toast.error(error?.response?.data?.message || 'Failed to create session');
        setSessionLoading(false);
        return;
      }
    }

    try {
      setSessionLoading(true);
      const token = await getHeygenToken();
      if (!token) throw new Error("HeyGen token not found!");

      const a = new StreamingAvatar({ token });
      avatarRef.current = a;

      a.on(StreamingEvents.AVATAR_START_TALKING, () => {
        avatarTalkingRef.current = true;
        setStatusFlag('tutorSpeaking', true);
        setStatusFlag('awaitingResponse', false);
      });

      a.on(StreamingEvents.AVATAR_STOP_TALKING, () => {
        avatarTalkingRef.current = false;
        lastAvatarStopTsRef.current = Date.now();
        setStatusFlag('tutorSpeaking', false);
      });

      a.on(StreamingEvents.STREAM_READY, (ev: any) => {
        if (videoRef.current && ev.detail) {
          videoRef.current.srcObject = ev.detail;
          // Ensure audio is unmuted and volume is set
          videoRef.current.muted = false;
          videoRef.current.volume = 1.0;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play().catch(() => { });
            // Double-check audio settings after play
            if (videoRef.current) {
              videoRef.current.muted = false;
              videoRef.current.volume = 1.0;
              console.log('[InteractiveTutorAI] Video audio settings:', {
                muted: videoRef.current.muted,
                volume: videoRef.current.volume,
                audioTracks: ev.detail?.getAudioTracks?.()?.length || 0,
              });
            }
          };
        }
      });

      a.on(StreamingEvents.STREAM_DISCONNECTED, () => {
        if (videoRef.current) videoRef.current.srcObject = null;
        setSessionActive(false);
        avatarRef.current = null;
        stopDeepgram();
      });

      await a.createStartAvatar({
        avatarName: poseId || "322e620d805b4706a6ff99d8ceabd37f",
        quality: AvatarQuality.Low,
        voice: {
          emotion: VoiceEmotion.FRIENDLY
        },
        activityIdleTimeout: 1000
      });

      setSessionActive(true);
      
      // Start Deepgram first
      await startDeepgram();
      
      // Wait a bit for Deepgram to fully initialize
      await new Promise(resolve => setTimeout(resolve, 500));

      // Initiate or resume conversation with greeting message
      // Note: We don't call speak() directly here because the socket event from backend
      // will trigger handleTranscript which will automatically queue it for HeyGen
      try {
        const userName = user?.name || user?.firstName || undefined;
        if (createdNewSession) {
          await InteractiveTutorAIService.initiateConversation(sessionToUse.sessionId, {
            userName,
            initialProblem: sessionToUse.initialProblem || problemInput.trim() || undefined,
          });
        } else {
          await InteractiveTutorAIService.resumeConversation(sessionToUse.sessionId, {
            userName,
          });
        }
        // Socket event will handle the greeting message and speak it via handleTranscript
        
        // Ensure Deepgram is still listening after greeting
        // Wait for greeting to complete, then ensure Deepgram is active
        setTimeout(() => {
          // Use refs to get current state (avoid closure issues)
          const currentSessionActive = sessionActive;
          const currentIsListening = isListening;
          
          if (currentSessionActive && deepgramLiveRef.current) {
            // Check if Deepgram connection is still open
            const readyState = typeof deepgramLiveRef.current.getReadyState === 'function' 
              ? deepgramLiveRef.current.getReadyState() 
              : null;
            
            if (readyState === 1) {
              // Connection is open, ensure listening state is set
              if (!currentIsListening) {
                console.log('[InteractiveTutorAI] Deepgram connection open but not listening, setting listening state...');
                setIsListening(true);
              }
            } else {
              // Connection is closed, restart Deepgram
              console.log('[InteractiveTutorAI] Deepgram connection closed after greeting, restarting...');
              startDeepgram();
            }
          } else if (currentSessionActive && !deepgramLiveRef.current) {
            // Deepgram not initialized, restart it
            console.log('[InteractiveTutorAI] Deepgram not initialized after greeting, starting...');
            startDeepgram();
          }
        }, 4000); // Wait 4 seconds after greeting to ensure it's complete and avatar has finished speaking
      } catch (error: any) {
        console.error('Failed to initiate conversation', error);
        // Don't show error toast - session started successfully, just greeting failed
      }

      toast.success("Session started");
    } catch (e: any) {
      console.error("startHeygenSession error:", e);
      stopDeepgram();
      toast.error(String(e?.message ?? "Failed to start session"));
    } finally {
      setSessionLoading(false);
    }
  }, [selectedSession, sessionActive, getHeygenToken, poseId, avatarDisplayName, avatarPoster, startDeepgram, stopDeepgram, problemInput, user, setStatusFlag]);




  // Stop HeyGen session
  const stopHeygenSession = useCallback(async () => {
    if (avatarRef.current) {
      try {
        // @ts-ignore
        await avatarRef.current.destroy();
      } catch (e) {
        console.error("Error destroying avatar", e);
      }
      avatarRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    stopDeepgram();
    setSessionActive(false);
    
    // Clean up streaming refs
    streamingResponseRef.current.clear();
    streamCompleteTimerRef.current.forEach((timer) => clearTimeout(timer));
    streamCompleteTimerRef.current.clear();
    hasStartedSpeakingRef.current.clear();
    
    if (activeSendControllerRef.current) {
      activeSendControllerRef.current.abort();
      activeSendControllerRef.current = null;
    }
    setIsAiResponding(false);
    
    // Clear speak queue
    speakQueueRef.current = [];
    isProcessingQueueRef.current = false;
    resetStatusFlags();
    
    toast.info("Session stopped");
  }, [stopDeepgram, resetStatusFlags]);
  
  // Handle confirmation modal proceed (stop session and perform action)
  const handleConfirmSessionChange = useCallback(async () => {
    setShowConfirmModal(false);
    
    if (pendingSessionAction) {
      // Stop the current session first
      await stopHeygenSession();
      
      // Then perform the pending action
      await performSessionAction(pendingSessionAction.session);
      
      // Clear pending action
      setPendingSessionAction(null);
    }
  }, [pendingSessionAction, stopHeygenSession, performSessionAction]);
  
  // Handle confirmation modal cancel
  const handleCancelSessionChange = useCallback(() => {
    setShowConfirmModal(false);
    setPendingSessionAction(null);
  }, []);




  // State to manage which equations to display in the panel
  const [displayEquations, setDisplayEquations] = useState<EquationItem[]>([]);
  const [equationsLoading, setEquationsLoading] = useState(false);
  
  // Ref for equation panel scrollable container (for auto-scrolling)
  const equationPanelScrollRef = useRef<HTMLDivElement | null>(null);

  // Function to trigger smooth auto-scroll in equation panel
  const triggerEquationAutoScroll = useCallback(() => {
    if (equationPanelScrollRef.current) {
      // Smooth scroll to bottom (halka sa - light scrolling)
      equationPanelScrollRef.current.scrollTo({
        top: equationPanelScrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, []);
  
  // Cache for equation images (latex -> imageUrl)
  const equationImageCacheRef = useRef<Map<string, string | null>>(new Map());

  // Function to fetch equation image from Wolfram Alpha via cloneImage API
  const getEquationImage = useCallback(async (latex: string): Promise<string | null> => {
    const trimmed = typeof latex === 'string' ? latex.trim() : '';
    if (!trimmed) return null;

    // Check cache first
    if (equationImageCacheRef.current.has(trimmed)) {
      return equationImageCacheRef.current.get(trimmed) ?? null;
    }

    try {
      const response = await instance.post('/tutor-ai/image-clone', { query: trimmed }, {
        responseType: 'blob',
        timeout: 10000,
      });

      const blob: Blob | undefined = response?.data;
      if (!blob) {
        equationImageCacheRef.current.set(trimmed, null);
        return null;
      }

      const url = URL.createObjectURL(blob);
      equationImageCacheRef.current.set(trimmed, url);
      return url;
    } catch (error) {
      console.error('Failed to fetch equation image', error);
      equationImageCacheRef.current.set(trimmed, null);
      return null;
    }
  }, []);

  // Convert equations to EquationItem format
  const equationItems = useMemo<EquationItem[]>(
    () => equations.map((eq, index) => ({
      id: eq._id,
      latex: eq.latex,
      context: eq.context || '',
      imageUrl: undefined, // Will be populated by useEffect
    })),
    [equations]
  );

  // Fetch images for equations when they change
  useEffect(() => {
    const fetchImages = async () => {
      const updatedItems = await Promise.all(
        equationItems.map(async (item) => {
          if (!item.latex || !item.latex.trim()) {
            return item;
          }
          
          const imageUrl = await getEquationImage(item.latex);
          return {
            ...item,
            imageUrl,
          };
        })
      );
      
      // Update displayEquations with image URLs
      setDisplayEquations((prev) => {
        // If prev is empty or different from updatedItems, use updatedItems
        if (prev.length === 0 || prev.length !== updatedItems.length) {
          return updatedItems;
        }
        
        // Merge with existing displayEquations to preserve any manually set items
        const prevMap = new Map(prev.map(eq => [eq.id, eq]));
        return updatedItems.map(item => {
          const existing = prevMap.get(item.id);
          return existing ? { ...existing, imageUrl: item.imageUrl } : item;
        });
      });
    };

    if (equationItems.length > 0) {
      fetchImages();
    }
  }, [equationItems, getEquationImage]);

  // Auto-scroll when new equations are added (halka sa smooth scrolling)
  useEffect(() => {
    if (displayEquations.length > 0 && equationsVisible) {
      // Small delay to ensure DOM is updated
      const scrollTimer = setTimeout(() => {
        triggerEquationAutoScroll();
      }, 200);
      
      return () => clearTimeout(scrollTimer);
    }
  }, [displayEquations.length, equationsVisible, triggerEquationAutoScroll]);

  // Cleanup: Revoke object URLs when component unmounts
  useEffect(() => {
    return () => {
      equationImageCacheRef.current.forEach((url) => {
        if (url) {
          URL.revokeObjectURL(url);
        }
      });
      equationImageCacheRef.current.clear();
    };
  }, []);

  // Update display equations when equationItems change (default behavior)
  // Note: Image fetching is handled in the useEffect above
  useEffect(() => {
    if (equationItems.length > 0 && displayEquations.length === 0) {
      setDisplayEquations(equationItems);
    }
  }, [equationItems, displayEquations.length]);

  // Convert messages to query summaries format
  const querySummariesForDisplay = useMemo(() => {
    const pairs: any[] = [];
    for (let i = 0; i < messages.length; i++) {
      if (messages[i].role === 'user' && messages[i + 1]?.role === 'assistant') {
        pairs.push({
          id: messages[i].messageId,
          question: messages[i].content,
          response: messages[i + 1].content,
          timestamp: new Date(messages[i].timestamp).toLocaleTimeString(),
        });
      }
    }
    return pairs;
  }, [messages]);

  // Convert equations to equation summaries
  const equationSummaries = useMemo(() => {
    const summaries: any[] = [];
    
    // Add current equation steps if available
    if (currentEquationSteps) {
      summaries.push({
        id: currentEquationSteps.messageId,
        title: currentEquationSteps.title,
        steps: currentEquationSteps.steps.map((step, index) => ({
          id: `${currentEquationSteps.messageId}-step-${index}`,
          label: step.label,
          latex: step.latex,
        })),
      });
    }
    
    // Add other equations from the list
    if (equations.length > 0) {
      equations.forEach((eq, index) => {
        // Skip if already added as currentEquationSteps
        if (eq._id !== currentEquationSteps?.messageId) {
          summaries.push({
            id: eq._id,
            title: eq.context || 'Equation',
            steps: [{
              id: eq._id,
              label: 'Equation',
              latex: eq.latex,
            }],
          });
        }
      });
    }
    
    return summaries;
  }, [equations, currentEquationSteps]);

  return (
    <div className={styles.TutorPage}>
      <div className="d-flex gap-3 align-items-center mt-md-4">
        <img fetchPriority="high" decoding="async"src={AvatarIcon} alt="Robi Icon" className={styles.RobiLogo} />
        <Heading label="Tutor" variant="heading1" />
      </div>

      <div className={styles.VideoStage}>
        <VideoSection
          posterUrl={avatarPoster}
          avatarName={avatarDisplayName}
          poseId={poseId}
          summaryPoints={summaryPoints}
          querySummaries={querySummariesForDisplay}
          equationSummaries={equationSummaries}
          sessionActive={sessionActive}
          sessionLoading={sessionLoading}
          summaryLoading={summaryLoading}
          onShowEquations={async (specificEquations?: EquationItem[]) => {
            setEquationsVisible(true);
            setEquationsExpanded(false);
            setEquationsLoading(true);
            
            try {
              let equationsToDisplay: EquationItem[] = [];
              
              if (specificEquations) {
                // Fetch images for specific equations if not already present
                equationsToDisplay = await Promise.all(
                  specificEquations.map(async (eq) => {
                    if (eq.imageUrl) return eq; // Already has image
                    if (!eq.latex || !eq.latex.trim()) return eq;
                    
                    const imageUrl = await getEquationImage(eq.latex);
                    return { ...eq, imageUrl };
                  })
                );
              } else {
                // Use equationItems (images already fetched in useEffect)
                equationsToDisplay = equationItems;
              }
              
              setDisplayEquations(equationsToDisplay);
            } catch (error) {
              console.error('Failed to load equations', error);
            } finally {
              setEquationsLoading(false);
            }
          }}
          videoRef={videoRef}
          sessionStatus={sessionStatus}
          selectedSession={selectedSession}
        />
      </div>

      <EquationPanel
        equations={displayEquations}
        expanded={equationsExpanded}
        visible={equationsVisible}
        loading={equationsLoading}
        onToggleExpand={() => setEquationsExpanded((prev) => !prev)}
        onClose={() => setEquationsVisible(false)}
        scrollRef={equationPanelScrollRef}
      />
      {!equationsVisible ? (
        <button
          type="button"
          className={styles.EquationReopen}
          onClick={() => setEquationsVisible(true)}
        >
          Reopen equations view
        </button>
      ) : null}

      <TabsComponent
        sessions={sessions}
        selectedSession={selectedSession}
        sessionsLoading={sessionsLoading}
        onSelectSession={selectSession}
        problemInput={problemInput}
        onProblemInputChange={setProblemInput}
        onProblemSubmit={handleProblemSubmit}
        isListening={isListening}
        transcriptText={transcriptText}
        sessionActive={sessionActive}
        sessionLoading={sessionLoading}
            onStartSession={startHeygenSession}
            onStopSession={stopHeygenSession}
            onUnselectSession={() => selectSession(null)}
        messages={messages}
        notes={notes}
        notesLoading={notesLoading}
        onSaveNotes={async (notesText: string) => {
          if (!selectedSession) return;
          try {
            await InteractiveTutorAIService.saveNotes(selectedSession.sessionId, notesText);
            toast.success('Notes saved');
          } catch (error: any) {
            toast.error('Failed to save notes');
          }
        }}
        onRefreshTranscript={refreshTranscript}
        progress={progress}
        progressLoading={progressLoading}
        onRefreshProgress={async () => {
          if (!selectedSession) {
            toast.warning("Please select a session first");
            return;
          }
          try {
            setProgressLoading(true);
            const progressRes = await InteractiveTutorAIService.getProgress(selectedSession.sessionId);
            setProgress(progressRes.data.data);
            toast.success('Progress refreshed');
          } catch (error: any) {
            console.error('Failed to refresh progress', error);
            toast.error('Failed to refresh progress');
          } finally {
            setProgressLoading(false);
          }
        }}
        onContinueSession={async (session: Session) => {
          // Select the session first
          setSelectedSession(session);
          selectedSessionRef.current = session;
          
          // Load session data
          await performSessionAction(session);
          
          // Wait a bit for state to update, then start session
          setTimeout(() => {
            startHeygenSession();
          }, 200);
        }}
      />
      
      {/* Question Popup */}
      {currentQuestion && (
        <QuestionPopup
          question={currentQuestion.question}
          options={currentQuestion.options}
          correctAnswerIndex={currentQuestion.correctAnswerIndex}
          explanation={currentQuestion.explanation}
          onAnswer={handleQuestionAnswer}
          onClose={() => {
            setCurrentQuestion(null);
            currentQuestionRef.current = null;
          }}
        />
      )}
      
      {/* Confirmation Modal for Session Change */}
      <ConfirmationModal
        show={showConfirmModal}
        onHide={handleCancelSessionChange}
        title="Stop Current Session?"
        confirmation={
          pendingSessionAction?.type === 'unselect'
            ? "Are you sure you want to stop the current session and unselect it?"
            : "Are you sure you want to stop the current session and switch to another session?"
        }
        okLabel="Yes, Stop Session"
        cancelLabel="Cancel"
        proceed={handleConfirmSessionChange}
        cancel={handleCancelSessionChange}
      />
    </div>
  );
};

export default InteractiveTutorAI;
