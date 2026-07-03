import { useCallback, useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import { RiFullscreenLine } from "react-icons/ri";
import { AiOutlineFullscreenExit } from "react-icons/ai";
import { PresentationInProgressComponent } from "./components/PresentationInProgressComponent";
import { ManageSlidesComponent } from "./ManageSlidesComponent";
import Button from 'src/components/common/Button'
let initialScript = false
import Music from './audio/building_bridges.mp3'
import { getAccessTokenHeygen } from "./utils/getAccessTokenHeygen";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskMode, TaskType } from "@heygen/streaming-avatar";
import { usePresentationDisruption } from "src/hooks/form/usePresentationDisruption";
import axios from "axios";
import MeetingBriefBackgroundImage from './stretegicBanner.jpg'
import ProgressBarQa from "src/components/common/ProgressBarQa";
import { AppDispatch } from "src/store";
import { addPresentationRecommendations } from "src/store/apps/recommendations";
import { useDispatch } from "react-redux";
import { useAuth } from "src/hooks/useAuth";
import { useDeepgramVoiceRecognition } from "./components/DeepgramVoiceRecognition";
import { StatusLoader } from "./components/StatusLoader";
import { TasksListPanel } from "./components/TasksListPanel";
import SocketService from "src/Services/socket.service";
import { getSessionToken } from "src/Services/http.service";
import { newRobiServer } from "src/Services/httpRobi.service";
import { toast } from "react-toastify";
import { getPresentationRecommendations } from "src/business/presentationDisruption";
import { getIntroForPresentationType } from "./utils/presentationIntros";

const PresentationStatusDisplayComponent = ({
  presentationInitialStatus,
  progressPercent,
  slidesProgress,
  errorStatus,
  errorDetails,
  errorMessage
}) => {

  const statusPercentage: any = {
    QUEUED: 10,
    COLLECTING_DATA: 20,
    GENERATING_SLIDES: 20,
    VALIDATING_CONTENT: 45,
    PREPARING_MEDIA: 50,
    GENERATING_RECOMMENDATIONS: 55,
    ADDING_AUDIO: 60,
    FINALIZING: 90,
    COMPLETE: 100          // Empty ⇒ nothing shown
  };
  const statusEstimateTime: any = {
    QUEUED: 120,
    COLLECTING_DATA: 100,
    GENERATING_SLIDES: 80,
    VALIDATING_CONTENT: 70,
    PREPARING_MEDIA: 60,
    GENERATING_RECOMMENDATIONS: 50,
    ADDING_AUDIO: 40,
    FINALIZING: 20,
    COMPLETE: 0          // Empty ⇒ nothing shown
  };

  const statusLabels: Record<string, string> = {
    QUEUED: 'Queued for processing',
    COLLECTING_DATA: 'Collecting data',
    GENERATING_SLIDES: 'Generating slides',
    VALIDATING_CONTENT: 'Validating content',
    PREPARING_MEDIA: 'Preparing media assets',
    GENERATING_RECOMMENDATIONS: 'Generating strategic recommendations',
    ADDING_AUDIO: 'Adding narration',
    FINALIZING: 'Finalizing presentation',
    COMPLETE: 'Presentation ready'
  };

  const derivedPercent = typeof progressPercent === 'number'
    ? progressPercent
    : statusPercentage[presentationInitialStatus] || 0;

  const estimate = statusEstimateTime[presentationInitialStatus] ?? 0;

  const totalSlides = slidesProgress?.total ?? 0;
  const completedSlides = slidesProgress?.completed ?? 0;
  const phase = slidesProgress?.phase ?? null;

  const slideStatuses = ['GENERATING_SLIDES', 'VALIDATING_CONTENT', 'PREPARING_MEDIA'];
  let slideStatusText: string | null = null;

  if (phase === 'slide_generation' && totalSlides > 0 && slideStatuses.includes(presentationInitialStatus)) {
    slideStatusText = `${completedSlides}/${totalSlides} slides generated`;
  } else if (phase === 'audio_generation' && totalSlides > 0 && presentationInitialStatus === 'ADDING_AUDIO') {
    slideStatusText = `${completedSlides}/${totalSlides} audio tracks generated`;
  }

  const isError = errorStatus && errorStatus !== 'NONE';
  const derivedErrorMessage = isError
    ? (errorDetails?.message || errorMessage || 'Presentation generation halted due to an error.')
    : null;

  const stageHint = isError && errorDetails?.stage
    ? errorDetails.stage.replace(/_/g, ' ')
    : null;

  const vendorHint = isError && errorDetails?.vendor
    ? errorDetails.vendor.replace(/_/g, ' ')
    : null;

  return (
    <div className={Styles.presentationloaderwrapper}>
      <div className={Styles.presentationloadercontainer}>
        <div className={Styles.presentationtext}>
          <h5>{statusLabels[presentationInitialStatus] || 'Generating presentation...'}</h5>
          {estimate > 60 ? (
            <h6>Estimated time remaining: 1 minute {estimate - 60} seconds</h6>
          ) : (
            <h6>Estimated time remaining: {estimate} seconds</h6>
          )}
          {slideStatusText ? <p className="mb-0">{slideStatusText}</p> : null}
          {isError ? (
            <div className={Styles.errorBanner}>
              <h6>Generation paused</h6>
              <p className="mb-1">{derivedErrorMessage}</p>
              {(stageHint || vendorHint) ? (
                <small>
                  {stageHint ? `Stage: ${stageHint}` : ''}
                  {stageHint && vendorHint ? ' · ' : ''}
                  {vendorHint ? `Service: ${vendorHint}` : ''}
                </small>
              ) : null}
            </div>
          ) : null}
        </div>
        <div className={`${Styles.progresswrapper} presentationProgressBar`}>
          <p>{derivedPercent}%</p>
          <ProgressBarQa
            progress={derivedPercent}
            defaultColor={'primary'}
            variant="responsiveHeight"
          />
        </div>
      </div>
    </div>
  );
};


const VideoStreamingComponent = ({
  presentationStatus,
  slideIndex,
  store,
  changeSlide,
  presentationId
}) => {

  const { permission, user, ThemeSettings } = useAuth();
  const dispatch = useDispatch<AppDispatch>();

  const {
    store: { videosList, presentationType },
  } = usePresentationDisruption(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const [stream, setStream] = useState<MediaStream>(null);
  const avatar = useRef(null);
  const mediaStreamAvatar = useRef<HTMLVideoElement>(null);
  const [initialized, setInitialized] = useState(false); // Track initialization
  const [sessionLoading, setSessionLoading] = useState(false);
  const [heygenAppear, setHengenAppear] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [financialVisual, setFinancialVisual] = useState<{ type: string; payload: any } | null>(null);

  const audioRefScript = useRef<HTMLAudioElement | null>(null);
  const autoRestartRef = useRef<boolean>(true);
  const requestAbortRef = useRef<AbortController | null>(null);
  const isPlayingRef = useRef(false);
  const lastPlayRef = useRef<{ url: string; sIndex: any } | null>(null);

  const avatarSpeakingRef = useRef(false);

  // Refs for API call management with abort and merge support
  const activeApiControllerRef = useRef<AbortController | null>(null);
  const pendingQueryRef = useRef<string>("");
  const isApiCallInProgressRef = useRef<boolean>(false);
  const currentSessionIdRef = useRef<string | null>(null);
  const streamingResponseRef = useRef<string>(""); // Accumulate streaming chunks

  // Chunk queue management for sequential HeyGen speaking
  const chunkQueueRef = useRef<Map<number, string>>(new Map());
  const expectedChunkIndexRef = useRef<number>(1);
  const isProcessingQueueRef = useRef<boolean>(false);
  const processingPromiseRef = useRef<Promise<void> | null>(null);
  const partialSentenceRef = useRef<string>("");
  const flushPartialOnCompleteRef = useRef<boolean>(false);
  const processQueueTimerRef = useRef<number | null>(null);
  const audioPreloadCacheRef = useRef<Map<string, HTMLAudioElement>>(new Map());
  const sentenceGapMsRef = useRef<number>(80);

  const playAudioFromURL = useCallback(
    (url: string, onEndedCallback: (i: any) => void = () => { }, sIndex: any) => {
      if (
        lastPlayRef.current &&
        lastPlayRef.current.url === url &&
        lastPlayRef.current.sIndex === sIndex
      ) {
        return;
      }
      lastPlayRef.current = { url, sIndex };
      if (audioRefScript.current) {
        audioRefScript.current.pause();
        audioRefScript.current = null;
      }
      if (requestAbortRef.current) {
        requestAbortRef.current.abort();
        requestAbortRef.current = null;
      }
      try {
        const audio = new Audio(url);
        audio.onended = () => {
          onEndedCallback(sIndex);
        };
        if (isPlayingRef.current) {
          audio.play().catch(err => console.warn('Autoplay blocked:', err));
        }
        audioRefScript.current = audio;
      } catch (err) {
        console.error('Audio play error', err);
      }
    },
    [],
  );

  const preloadAudio = useCallback((url?: string) => {
    if (!url) return;
    if (audioPreloadCacheRef.current.has(url)) return;
    try {
      const audio = new Audio();
      audio.preload = "auto";
      audio.src = url;
      audio.load();
      audioPreloadCacheRef.current.set(url, audio);

      // Keep cache small
      if (audioPreloadCacheRef.current.size > 4) {
        const firstKey = audioPreloadCacheRef.current.keys().next().value;
        if (firstKey) audioPreloadCacheRef.current.delete(firstKey);
      }
    } catch (err) {
      console.warn("Audio preload error", err);
    }
  }, []);

  const enterFullScreen = () => {
    setIsFullScreen(true);
  };
  const exitFullScreen = () => {
    setIsFullScreen(false);
  };

  const handlePlayPause = async () => {
    try {
      if (isPlayingRef.current) {
        await audioRefScript.current?.play()
      } else {
        await audioRefScript.current?.pause()
      }
      setIsPlaying(!isPlaying)
    } catch (e) {
      console.log('e in handlerPlayPause...', e)
    }
  };

  const toggleBackgroundMusic = async (isPlay = false) => {
    if (!audioRef.current) {
      audioRef.current = new Audio(Music);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.04
    }
    if (isPlay) {
      audioRef.current.play()
      await audioRefScript.current?.play()
        .then(() => {
          isPlayingRef.current = true;
        })
        .catch((error) => {
          console.error('Error trying to play music:', error);
        });
    } else {
      audioRef.current.pause();
      await audioRefScript.current?.pause()
      isPlayingRef.current = false;
    }
  };

  const formatCurrency = (value: any) => {
    const numberValue = Number(value ?? 0);
    if (!Number.isFinite(numberValue)) return "$0";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(numberValue);
  };

  const formatPercent = (value: any) => {
    const numberValue = Number(value ?? 0);
    if (!Number.isFinite(numberValue)) return "0%";
    return `${numberValue.toFixed(1)}%`;
  };

  /* ----------------- Deepgram Voice Recognition ----------------- */
  // Enable Deepgram when HeyGen avatar is active and initialized
  const shouldEnableDeepgram = heygenAppear && initialized && !!stream;

  const { start: startDeepgram, stop: stopDeepgram } = useDeepgramVoiceRecognition({
    enabled: shouldEnableDeepgram,
    endpointing: 1500,
    onTranscript: (text, isFinal) => {
      console.log('[VideoStreamingComponent] Transcript received:', { text, isFinal, enabled: shouldEnableDeepgram });

      // Interrupt immediately when user starts speaking (interim transcript)
      if (!isFinal && text.trim()) {
        // User is speaking - interrupt avatar immediately
        if (avatarSpeakingRef.current && avatar.current) {
          console.log('[VideoStreamingComponent] User speaking detected - interrupting avatar immediately');
          avatar.current.interrupt().catch(console.error);
        }

        // Abort previous API call if in progress (user is speaking, so abort current response)
        if (activeApiControllerRef.current && isApiCallInProgressRef.current) {
          console.log('[VideoStreamingComponent] User speaking - aborting previous API call');
          activeApiControllerRef.current.abort();
          activeApiControllerRef.current = null;
        }
      }

      // When final transcript is received, send to LLM
      if (isFinal && text.trim()) {
        console.log('[VideoStreamingComponent] Final transcript received:', text);

        // If there's a pending query from previous API call, merge it
        const mergedQuery = pendingQueryRef.current
          ? `${pendingQueryRef.current} ${text}`.trim()
          : text;

        // Abort previous API call if still in progress
        if (activeApiControllerRef.current && isApiCallInProgressRef.current) {
          console.log('[VideoStreamingComponent] Aborting previous API call, merging with new transcript');
          activeApiControllerRef.current.abort();
          activeApiControllerRef.current = null;
        }

        // Store the merged query and make new API call
        pendingQueryRef.current = mergedQuery;
        handleLLM(mergedQuery);
      }
    },
    onError: (error) => {
      console.error('[VideoStreamingComponent] Deepgram error:', error);
    },
    language: 'en-US',
  });

  // Socket listeners for streaming chunks
  useEffect(() => {
    const socket = SocketService.connect();

    const sanitizeChunkForSpeech = (text: string): string => {
      if (!text) return "";
      let cleaned = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
      cleaned = cleaned.replace(/\*\*/g, "").replace(/__/g, "").replace(/`/g, "");
      cleaned = cleaned.replace(/^\s*[-*•]+\s+/gm, "");
      cleaned = cleaned.replace(/^\s*\d+[\).\s]+\s*/gm, "");
      cleaned = cleaned.replace(/^\s*[-*•]{1,3}\s*$/gm, "");
      cleaned = cleaned.replace(/\s+/g, " ").trim();
      return cleaned;
    };

    const extractSentences = (text: string): { sentences: string[]; remainder: string } => {
      const sentences: string[] = [];
      let remaining = text.trim();
      while (remaining.length > 0) {
        let found = false;
        for (let i = 0; i < remaining.length; i++) {
          const char = remaining[i];
          if (char === "." || char === "!" || char === "?") {
            const nextChar = remaining[i + 1];
            if (i === remaining.length - 1 || (nextChar && /\s/.test(nextChar))) {
              const sentence = remaining.slice(0, i + 1).trim();
              if (sentence) sentences.push(sentence);
              remaining = remaining.slice(i + 1).trimStart();
              found = true;
              break;
            }
          }
        }
        if (!found) break;
      }
      return { sentences, remainder: remaining };
    };

    const scheduleProcessQueue = () => {
      if (processQueueTimerRef.current) return;
      processQueueTimerRef.current = window.setTimeout(() => {
        processQueueTimerRef.current = null;
        processChunkQueue().catch((error) => {
          console.error('[VideoStreamingComponent] Error processing chunk queue:', error);
        });
      }, 50);
    };

    const handleStreamStart = (data: any) => {
      // Check session match
      if (data.sessionId === currentSessionIdRef.current) {
        console.log('[VideoStreamingComponent] Stream started:', data);
        streamingResponseRef.current = ""; // Reset accumulated response
        partialSentenceRef.current = "";
        flushPartialOnCompleteRef.current = false;

        // Reset chunk queue for new stream
        chunkQueueRef.current.clear();
        expectedChunkIndexRef.current = 1;
        isProcessingQueueRef.current = false;
        processingPromiseRef.current = null;
      }
    };

    // Process chunk queue sequentially with proper await
    const processChunkQueue = async () => {
      // If already processing, return existing promise
      if (isProcessingQueueRef.current && processingPromiseRef.current) {
        return processingPromiseRef.current;
      }

      isProcessingQueueRef.current = true;

      const processingPromise = (async () => {
        try {
          // Process all sequential chunks one by one
          while (chunkQueueRef.current.has(expectedChunkIndexRef.current)) {
            const chunkIndex = expectedChunkIndexRef.current;
            const chunk = chunkQueueRef.current.get(chunkIndex)!;
            chunkQueueRef.current.delete(chunkIndex);

            console.log(`[VideoStreamingComponent] ▶️  Speaking chunk #${chunkIndex} (queue size: ${chunkQueueRef.current.size}):`, chunk);

            // Combine with partial sentence and only speak complete sentences
            const combined = [partialSentenceRef.current, chunk].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
            const { sentences, remainder } = extractSentences(combined);
            partialSentenceRef.current = remainder;

            for (const sentence of sentences) {
              if (avatar.current && heygenAppear) {
                try {
                  await handleSpeak(sentence);
                  console.log(`[VideoStreamingComponent] ✅ Sentence spoken (chunk #${chunkIndex}):`, sentence);
                  if (sentenceGapMsRef.current > 0) {
                    await new Promise((resolve) => setTimeout(resolve, sentenceGapMsRef.current));
                  }
                } catch (error) {
                  console.error(`[VideoStreamingComponent] ❌ Error speaking sentence (chunk #${chunkIndex}):`, error);
                }
              }
            }

            expectedChunkIndexRef.current++;
          }

          if (
            flushPartialOnCompleteRef.current &&
            !chunkQueueRef.current.has(expectedChunkIndexRef.current) &&
            partialSentenceRef.current.trim()
          ) {
            const leftover = partialSentenceRef.current.trim();
            partialSentenceRef.current = "";
            flushPartialOnCompleteRef.current = false;
            if (avatar.current && heygenAppear) {
              try {
                await handleSpeak(leftover);
                console.log('[VideoStreamingComponent] ✅ Flushed final partial sentence:', leftover);
              } catch (error) {
                console.error('[VideoStreamingComponent] ❌ Error speaking final partial sentence:', error);
              }
            }
          }
        } finally {
          isProcessingQueueRef.current = false;
          processingPromiseRef.current = null;
        }
      })();

      processingPromiseRef.current = processingPromise;
      return processingPromise;
    };

    const handleStreamChunk = (data: any) => {
      // Check session match
      if (data.sessionId === currentSessionIdRef.current) {
        const rawChunk = data.content || '';
        const chunkIndex = data.chunkIndex || 0;

        const cleanedChunk = sanitizeChunkForSpeech(rawChunk);
        if (cleanedChunk.trim()) {
          streamingResponseRef.current = streamingResponseRef.current
            ? `${streamingResponseRef.current} ${cleanedChunk}`
            : cleanedChunk;
          console.log(`[VideoStreamingComponent] 📥 Received chunk #${chunkIndex} (expecting #${expectedChunkIndexRef.current}):`, cleanedChunk);

          // Add chunk to queue with its index
          chunkQueueRef.current.set(chunkIndex, cleanedChunk);

          // Trigger queue processing (batched)
          scheduleProcessQueue();
        }
      }
    };

    const handleStreamComplete = (data: any) => {
      // Check session match
      if (data.sessionId === currentSessionIdRef.current) {
        console.log('[VideoStreamingComponent] Stream complete:', data);
        const fullResponse = data.fullResponse || streamingResponseRef.current;
        console.log('[VideoStreamingComponent] Full response:', fullResponse);

        // Flush any remaining partial sentence
        flushPartialOnCompleteRef.current = true;
        scheduleProcessQueue();

        // Clear state
        streamingResponseRef.current = "";

        // Clear pending query since stream completed
        pendingQueryRef.current = "";
        isApiCallInProgressRef.current = false;
        activeApiControllerRef.current = null;
      }
    };

    const handleStreamError = (data: any) => {
      // Check session match
      if (data.sessionId === currentSessionIdRef.current) {
        console.error('[VideoStreamingComponent] Stream error:', data.error);
        streamingResponseRef.current = ""; // Reset
        partialSentenceRef.current = "";
        flushPartialOnCompleteRef.current = false;

        // Clear state on error
        pendingQueryRef.current = "";
        isApiCallInProgressRef.current = false;
        activeApiControllerRef.current = null;

        // Speak error message
        if (avatar.current && heygenAppear) {
          handleSpeak("Something went wrong. Please try again.").catch(console.error);
        }
      }
    };

    socket.on('presentation-stream-start', handleStreamStart);
    socket.on('presentation-stream-chunk', handleStreamChunk);
    socket.on('presentation-stream-complete', handleStreamComplete);
    socket.on('presentation-stream-error', handleStreamError);

    return () => {
      socket.off('presentation-stream-start', handleStreamStart);
      socket.off('presentation-stream-chunk', handleStreamChunk);
      socket.off('presentation-stream-complete', handleStreamComplete);
      socket.off('presentation-stream-error', handleStreamError);
      if (processQueueTimerRef.current) {
        clearTimeout(processQueueTimerRef.current);
        processQueueTimerRef.current = null;
      }
    };
  }, [heygenAppear]);

  const handleTaskDelete = async (taskId: string, taskNumber: number, taskTitle: string) => {
    console.log('🗑️ [VideoStreamingComponent] Task delete requested:', { taskId, taskNumber, taskTitle });

    // Trigger LLM call with task number for deletion
    const userMessage = `Delete task ${taskNumber}`;
    await handleLLM(userMessage);
  };

  const handleLLM = async (userMsg: string) => {
    console.log('[VideoStreamingComponent] handleLLM called with:', userMsg);

    const sessionId = `presentation-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    currentSessionIdRef.current = sessionId;
    streamingResponseRef.current = "";

    // AbortController so existing abort logic (activeApiControllerRef.abort()) still works
    const controller = new AbortController();
    activeApiControllerRef.current = controller;
    isApiCallInProgressRef.current = true;

    try {
      console.log('[VideoStreamingComponent] Making API call to LLM...');

      // newRobiServer interceptor automatically adds:
      //   Authorization: Bearer {sessionToken}
      //   X-Request-Origin: window.location.origin (production-safe)
      //   app-id: VITE_APP_ID (tenant header)
      //   withCredentials: true (session cookies)
      await newRobiServer.post(
        '/presentation/streaming-chat/stream',
        {
          user_input: userMsg,
          user_id: user._id,
          business_id: user.businessId,
          presentation_id: presentationId,
          collection_name: [store.collection_name],
          additional_keys: {
            token_mapping: getSessionToken(),
            source: "PRESENTATION_DISRUPTION",
            function: "Presentation",
            presentationId: presentationId,
            presentationType: store?.presentationType || "",
            collectionName: [store.collection_name],
            app_id: import.meta.env.VITE_APP_ID,
            origin_access: window.location.origin,
          },
          session_id: sessionId,
        },
        { signal: controller.signal },
      );

      // Response chunks arrive via socket events — HTTP response body not needed

    } catch (err: any) {
      // axios cancel / abort — expected when user sends new message mid-response
      if (axios.isCancel?.(err) || err?.code === 'ERR_CANCELED' || err?.name === 'CanceledError') {
        console.log('[VideoStreamingComponent] API call was cancelled (expected)');
        pendingQueryRef.current = userMsg;
        return;
      }

      console.error("[VideoStreamingComponent] LLM error", err);

      pendingQueryRef.current = "";
      isApiCallInProgressRef.current = false;
      activeApiControllerRef.current = null;

      await handleSpeak("something went wrong.");
    }
  };


  async function startPresentation() {
    let token = await getAccessTokenHeygen()
    avatar.current = new StreamingAvatar({ token: token });



    avatar.current.on(StreamingEvents.AVATAR_START_TALKING, (e) => {
      avatarSpeakingRef.current = true;
    });
    avatar.current.on(StreamingEvents.AVATAR_STOP_TALKING, (e) => {
      avatarSpeakingRef.current = false;
    });
    avatar.current.on(StreamingEvents.STREAM_DISCONNECTED, () => {
      setHengenAppear(false)
      setIsPlaying(true)
      // Deepgram will automatically stop when heygenAppear becomes false
      if (videosList.length > 0) {
        playAudioFromURL(videosList[videosList.length - 1]?.videoObj?.audioUrl, changeSlide, 1)
      }
      if (isPlaying) {
        toggleBackgroundMusic(true)
      }
    });
    avatar.current?.on(StreamingEvents.STREAM_READY, (event) => {
      const intro = getIntroForPresentationType(presentationType);
      handleSpeak(intro);
      setStream(event.detail);
    });
    avatar.current?.on(StreamingEvents.USER_START, (event) => {
      console.log("[VideoStreamingComponent] User started talking - interrupting avatar immediately");
      // Interrupt avatar immediately when user starts speaking
      if (avatarSpeakingRef.current && avatar.current) {
        avatar.current.interrupt().catch(console.error);
      }

      // Abort any in-progress API call
      if (activeApiControllerRef.current && isApiCallInProgressRef.current) {
        console.log('[VideoStreamingComponent] User started talking - aborting API call');
        activeApiControllerRef.current.abort();
        activeApiControllerRef.current = null;
      }
    });
    avatar.current?.on(StreamingEvents.USER_STOP, (event) => {
    });
    await avatar.current.createStartAvatar({
      quality: AvatarQuality.Low,
      avatarName: ThemeSettings?.presentation_ai?.avatar_id ? ThemeSettings?.presentation_ai?.avatar_id : '119e594696d44a91a4e33f8660780fec',
      knowledgeId: '7b23ad64d5304de0a2583819cedc7c1a',
      knowledgeBase: store?.knowledgeBasePrompt || "", // your customized prompt content
      voice: {
        rate: 1.2, // 0.5 ~ 1.5
        emotion: 'exited',
        voice_id: '2e4ccc35dda349fba9a6fea46a12571e'
      },
      activityIdleTimeout: 500,
    });
    setSessionLoading(true)
    try {
      setStream(avatar.current.mediaStream);
      setInitialized(true); // Set initialized to true
    } catch (error) {
      setSessionLoading(false)
      console.log(error, "error in catch");
    }
  }

  async function handleInterrupt() {
    if (!initialized || !avatar.current) {
      return;
    }
    await avatar.current?.interrupt().catch((e) => { });
  }

  async function handleSpeak(text: any): Promise<void> {
    if (!avatar.current) {
      console.warn('[handleSpeak] Avatar not available');
      return;
    }

    console.log('[handleSpeak] 🎤 Speaking (SYNC mode - will wait):', text);
    avatarSpeakingRef.current = true;

    try {
      // Use SYNC mode - blocks until speaking is complete
      // This ensures true sequential speaking
      await avatar.current.speak({
        text: text,
        taskType: TaskType.REPEAT,
        taskMode: TaskMode.SYNC  // Changed to SYNC for sequential guarantee
      });

      console.log('[handleSpeak] ✅ Finished speaking');
    } catch (e: any) {
      console.error('[handleSpeak] ❌ Error speaking:', e);
      throw e;
    }
  }

  async function stop() {
    await avatar.current.stopAvatar().then(() => {
      setStream(null)
      mediaStreamAvatar.current.srcObject = null
    }).catch((err) => {
      console.log(err)
    })
    // Deepgram will automatically stop when heygenAppear becomes false
  }

  useEffect(() => {
    if (stream && mediaStreamAvatar.current) {
      mediaStreamAvatar.current.srcObject = stream;
      mediaStreamAvatar.current.onloadedmetadata = () => {
        mediaStreamAvatar.current!.play();
        setSessionLoading(false)
      };
    }
  }, [mediaStreamAvatar, stream]);

  useEffect(() => {
    if (videosList.length > 0) {
      if (slideIndex == videosList?.length) {
        setHengenAppear(true)
        startPresentation();
        if (isPlaying) {
          setIsPlaying(false)
          toggleBackgroundMusic(false)
        }
      } else {
        stop()
      }
    }
  }, [slideIndex]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRefScript.current?.pause();
      requestAbortRef.current?.abort();
      // Deepgram will automatically stop when component unmounts
      try { avatar.current?.stopAvatar(); } catch (_) { }
      if (processQueueTimerRef.current) {
        clearTimeout(processQueueTimerRef.current);
        processQueueTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    toggleBackgroundMusic(isPlaying)
  }, [isPlaying])

  // Load recommendations for presentation when presentationId is available
  useEffect(() => {
    const loadRecommendations = async () => {
      if (presentationId) {
        try {
          console.log('presenationid....', presentationId)
          // Fetch real recommendations from API using business function
          const data = await getPresentationRecommendations(presentationId);
          
          console.log('presenationid data....', data.data)
          if (data && data.data) {
            const recommendations = data.data || [];
            dispatch(addPresentationRecommendations(recommendations));
          } else {
            toast.info('No recommendations found. Showing fallback recommendations.', { position: "top-right", autoClose: 4000 });
          }
        } catch (error) {
          console.error('❌ [VideoStreamingComponent] Error fetching recommendations:', error);
          toast.error('Error fetching recommendations. Showing fallback recommendations.', { position: "top-right", autoClose: 4000 });
        }
      }
    };

    loadRecommendations();
  }, [presentationId, dispatch]);

  // Listen for real AI-generated recommendations from backend
  useEffect(() => {
    const handleRecommendationsGenerated = async (data: any) => {
      if (data.presentationId === presentationId) {
        toast.success(
          `${data.recommendationsCount} strategic recommendations generated! Check the recommendations panel.`,
          { position: "top-right", autoClose: 5000, }
        );
        try {
          console.log('presentation id.....', presentationId)

          const data = await getPresentationRecommendations(presentationId);
          console.log('data... presnetation recommendations....', data.data)
          if (data && data.data) {
            const recommendations = data.data || [];
            dispatch(addPresentationRecommendations(recommendations));
          }
        } catch (error) {
          console.error('❌ [VideoStreamingComponent] Error refreshing recommendations:', error);
        }
      }
    };
    SocketService.on('presentation-recommendations-generated', handleRecommendationsGenerated);
    SocketService.on('presentation-recommendations-updated', handleRecommendationsGenerated);
    return () => {
      SocketService.off('presentation-recommendations-generated', handleRecommendationsGenerated);
      SocketService.off('presentation-recommendations-updated', handleRecommendationsGenerated);
    };
  }, [presentationId, dispatch]);

  useEffect(() => {
    const isSamePresentation = (data: any) => data?.presentationId === presentationId;

    const handleSnapshot = (data: any) => {
      if (!isSamePresentation(data)) return;
      setFinancialVisual({ type: "snapshot", payload: data?.payload || {} });
      toast.info("Financial snapshot displayed on screen.", { position: "top-right", autoClose: 3000 });
    };

    const handleAging = (data: any) => {
      if (!isSamePresentation(data)) return;
      setFinancialVisual({ type: "aging", payload: data?.payload || {} });
      toast.info("AR/AP aging displayed on screen.", { position: "top-right", autoClose: 3000 });
    };

    const handleCashflowBridge = (data: any) => {
      if (!isSamePresentation(data)) return;
      setFinancialVisual({ type: "cashflow_bridge", payload: data?.payload || {} });
      toast.info("Cash flow bridge displayed on screen.", { position: "top-right", autoClose: 3000 });
    };

    const handleVariance = (data: any) => {
      if (!isSamePresentation(data)) return;
      setFinancialVisual({ type: "variance_explainer", payload: data?.payload || {} });
      toast.info("Variance explainer displayed on screen.", { position: "top-right", autoClose: 3000 });
    };

    const handleRiskHeatmap = (data: any) => {
      if (!isSamePresentation(data)) return;
      setFinancialVisual({ type: "risk_heatmap", payload: data?.payload || {} });
      toast.info("Risk heatmap displayed on screen.", { position: "top-right", autoClose: 3000 });
    };

    const handleScenarioCompare = (data: any) => {
      if (!isSamePresentation(data)) return;
      setFinancialVisual({ type: "scenario_compare", payload: data?.payload || {} });
      toast.info("Scenario comparison displayed on screen.", { position: "top-right", autoClose: 3000 });
    };

    const handleChecklist = (data: any) => {
      if (!isSamePresentation(data)) return;
      setFinancialVisual({ type: "take_action_checklist", payload: data?.payload || {} });
      toast.info("Take action checklist displayed on screen.", { position: "top-right", autoClose: 3000 });
    };

    const handleDataQuality = (data: any) => {
      if (!isSamePresentation(data)) return;
      setFinancialVisual({ type: "data_quality_flags", payload: data?.payload || {} });
      toast.info("Data quality flags displayed on screen.", { position: "top-right", autoClose: 3000 });
    };

    SocketService.on("financial-pulse-snapshot", handleSnapshot);
    SocketService.on("financial-pulse-aging", handleAging);
    SocketService.on("financial-pulse-cashflow-bridge", handleCashflowBridge);
    SocketService.on("financial-pulse-variance", handleVariance);
    SocketService.on("financial-pulse-risk-heatmap", handleRiskHeatmap);
    SocketService.on("financial-pulse-scenario-compare", handleScenarioCompare);
    SocketService.on("financial-pulse-take-action-checklist", handleChecklist);
    SocketService.on("financial-pulse-data-quality-flags", handleDataQuality);

    return () => {
      SocketService.off("financial-pulse-snapshot", handleSnapshot);
      SocketService.off("financial-pulse-aging", handleAging);
      SocketService.off("financial-pulse-cashflow-bridge", handleCashflowBridge);
      SocketService.off("financial-pulse-variance", handleVariance);
      SocketService.off("financial-pulse-risk-heatmap", handleRiskHeatmap);
      SocketService.off("financial-pulse-scenario-compare", handleScenarioCompare);
      SocketService.off("financial-pulse-take-action-checklist", handleChecklist);
      SocketService.off("financial-pulse-data-quality-flags", handleDataQuality);
    };
  }, [presentationId]);

  useEffect(() => {
    const currentAudioURL = videosList[slideIndex - 1]?.videoObj?.audioUrl;
    if (currentAudioURL) {
      playAudioFromURL(currentAudioURL, changeSlide, slideIndex + 1);
    }

    // Preload upcoming slide audio for smoother transitions
    const nextAudioURL = videosList[slideIndex]?.videoObj?.audioUrl;
    const nextNextAudioURL = videosList[slideIndex + 1]?.videoObj?.audioUrl;
    preloadAudio(nextAudioURL);
    preloadAudio(nextNextAudioURL);
  }, [slideIndex, videosList, preloadAudio]);


  return (
    <>
      <div className={`${Styles.Video} ${isFullScreen ? Styles.fullScreen : ""}`} style={{
        backgroundImage: `url(${ThemeSettings?.presentation_ai?.initial_image_url ? ThemeSettings?.presentation_ai?.initial_image_url : MeetingBriefBackgroundImage})`,
        backgroundSize: 'cover'
      }}>
        {presentationStatus !== 'COMPLETE' ? <>
          <PresentationStatusDisplayComponent
            presentationInitialStatus={presentationStatus}
            progressPercent={store.progressPercent}
            slidesProgress={store.slidesProgress}
            errorStatus={store.errorStatus}
            errorDetails={store.lastError}
            errorMessage={store.errorMessage}
          />
        </> : <>
          <div className={Styles.HeygenAvatar} style={{ backgroundColor: 'blue' }}>
            {(heygenAppear && !(stream && mediaStreamAvatar?.current && initialized && heygenAppear)) ? <p className={Styles.BlinkingText}>
              Please hold on for a moment while we connected</p> : null}
            <video
              poster={ThemeSettings?.presentation_ai?.avatar_image_url ? ThemeSettings?.presentation_ai?.avatar_image_url : 'https://files2.heygen.ai/avatar/v3/119e594696d44a91a4e33f8660780fec/full/2.2/preview_target.webp'}
              ref={mediaStreamAvatar}
              autoPlay
              playsInline
              className={isFullScreen ? Styles.fullScreen : ""}
              style={{
                width: "100%",
                objectFit: "cover",
                position: 'absolute',
                left: '0',
                top: '0',
                opacity: heygenAppear ? 1 : 0,
                visibility: heygenAppear ? "visible" : "hidden",
                transition: 'opacity 2.5s ease',
              }}
            >
              <track kind="captions" />
            </video>

            {/* Tasks List Panel Component */}
            <TasksListPanel
              heygenAppear={heygenAppear}
              currentSessionIdRef={currentSessionIdRef}
              onTaskDelete={handleTaskDelete}
            />

            {/* Status Loader Component */}
            <StatusLoader
              heygenAppear={heygenAppear}
              currentSessionIdRef={currentSessionIdRef}
            />

            {heygenAppear && financialVisual ? (
              <div
                style={{
                  position: "absolute",
                  top: "18px",
                  left: "18px",
                  zIndex: 25,
                  width: "320px",
                  background: "rgba(17, 24, 39, 0.86)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  borderRadius: "12px",
                  color: "#fff",
                  padding: "12px",
                  backdropFilter: "blur(4px)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <strong>{financialVisual?.payload?.title || "Financial Insight"}</strong>
                  <button
                    onClick={() => setFinancialVisual(null)}
                    style={{ background: "transparent", color: "#fff", border: "none", cursor: "pointer" }}
                  >
                    x
                  </button>
                </div>

                {financialVisual.type === "snapshot" ? (
                  <div style={{ fontSize: "13px", lineHeight: 1.5 }}>
                    <div>Cash in Bank: {formatCurrency(financialVisual.payload?.cashInBank)}</div>
                    <div>Cash Collected: {formatCurrency(financialVisual.payload?.cashCollected)}</div>
                    <div>Collection Rate: {formatPercent(financialVisual.payload?.collectionRate)}</div>
                    <div>Match Rate: {formatPercent(financialVisual.payload?.reconciliationMatchRate)}</div>
                  </div>
                ) : null}

                {financialVisual.type === "aging" ? (
                  <div style={{ fontSize: "13px", lineHeight: 1.5 }}>
                    <div>AR 0-30: {formatCurrency(financialVisual.payload?.arBuckets?.current_0_30)}</div>
                    <div>AR 31-60: {formatCurrency(financialVisual.payload?.arBuckets?.days_31_60)}</div>
                    <div>AR 61-90: {formatCurrency(financialVisual.payload?.arBuckets?.days_61_90)}</div>
                    <div>AR 90+: {formatCurrency(financialVisual.payload?.arBuckets?.days_90_plus)}</div>
                    <div style={{ marginTop: "8px" }}>AP 0-30: {formatCurrency(financialVisual.payload?.apBuckets?.current_0_30)}</div>
                    <div>AP 31-60: {formatCurrency(financialVisual.payload?.apBuckets?.days_31_60)}</div>
                    <div>AP 61-90: {formatCurrency(financialVisual.payload?.apBuckets?.days_61_90)}</div>
                    <div>AP 90+: {formatCurrency(financialVisual.payload?.apBuckets?.days_90_plus)}</div>
                  </div>
                ) : null}

                {financialVisual.type === "cashflow_bridge" ? (
                  <div style={{ fontSize: "13px", lineHeight: 1.5 }}>
                    <div>Opening Cash: {formatCurrency(financialVisual.payload?.openingCash)}</div>
                    <div>Inflow: {formatCurrency(financialVisual.payload?.inflow)}</div>
                    <div>Outflow: {formatCurrency(financialVisual.payload?.outflow)}</div>
                    <div>Closing Cash: {formatCurrency(financialVisual.payload?.closingCash)}</div>
                  </div>
                ) : null}

                {financialVisual.type === "variance_explainer" ? (
                  <div style={{ fontSize: "13px", lineHeight: 1.5 }}>
                    <div>Target: {formatCurrency(financialVisual.payload?.target)}</div>
                    <div>Actual: {formatCurrency(financialVisual.payload?.actual)}</div>
                    <div>Variance: {formatCurrency(financialVisual.payload?.variance)}</div>
                    <div>Variance %: {formatPercent(financialVisual.payload?.variancePercent)}</div>
                  </div>
                ) : null}

                {financialVisual.type === "risk_heatmap" ? (
                  <div style={{ fontSize: "13px", lineHeight: 1.5 }}>
                    {(financialVisual.payload?.items || []).map((item: any, index: number) => (
                      <div key={`${item?.risk || "risk"}-${index}`}>
                        {item?.risk}: {item?.severity} ({item?.score || 0})
                      </div>
                    ))}
                  </div>
                ) : null}

                {financialVisual.type === "scenario_compare" ? (
                  <div style={{ fontSize: "13px", lineHeight: 1.5 }}>
                    <div>Baseline: {formatCurrency(financialVisual.payload?.baseline)}</div>
                    <div>Optimistic: {formatCurrency(financialVisual.payload?.optimistic)}</div>
                    <div>Stressed: {formatCurrency(financialVisual.payload?.stressed)}</div>
                  </div>
                ) : null}

                {financialVisual.type === "take_action_checklist" ? (
                  <div style={{ fontSize: "13px", lineHeight: 1.5 }}>
                    {(financialVisual.payload?.items || []).map((item: string, index: number) => (
                      <div key={`checklist-${index}`}>- {item}</div>
                    ))}
                  </div>
                ) : null}

                {financialVisual.type === "data_quality_flags" ? (
                  <div style={{ fontSize: "13px", lineHeight: 1.5 }}>
                    <div>Overdue Invoices: {financialVisual.payload?.overdueInvoicesCount || 0}</div>
                    <div>Overdue Bills: {financialVisual.payload?.overdueBillsCount || 0}</div>
                    <div>Unmatched Bank Entries: {financialVisual.payload?.unmatchedBankCount || 0}</div>
                    <div style={{ marginTop: "8px" }}>
                      Missing Slide Fields: {(financialVisual.payload?.missingSlideFields || []).join(", ") || "None"}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className={Styles.BtnWrap} style={{ display: heygenAppear ? 'flex' : 'none' }}>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <Button
                  label="Stop Presentation"
                  isLoading={!(stream && mediaStreamAvatar?.current && initialized && heygenAppear)}
                  onClick={() => {
                    stop()
                  }}
                />
              </div>
            </div>
          </div>

          <div style={{ display: heygenAppear ? 'none' : 'flex', backgroundImage: 'none', backgroundColor: 'white' }}>
            <ManageSlidesComponent slideIndex={slideIndex} />
            <div className={Styles.BtnWrap} style={{ zIndex: '12', width: '300px', margin: '0 auto' }}>
              <Button
                label={isPlaying ? "Pause" : "Begin Presentation"}
                isLoading={presentationStatus != 'COMPLETE' && stream && mediaStreamAvatar?.current && initialized ? true : false}
                onClick={() => {
                  handlePlayPause()
                }}
              />
            </div>
          </div>

        </>}
        <div className={`${Styles.bottomBar} ${isFullScreen ? Styles.fullScreenbottombar : ""}`} style={{ backgroundColor: 'rgba(0,0,0,0)', zIndex: '0' }}>
          {!isFullScreen ? (
            <button onClick={enterFullScreen} style={{ color: 'black' }}>
              Full Screen <RiFullscreenLine />{" "}
            </button>
          ) : (
            <button onClick={exitFullScreen} style={{ color: 'black', }}>
              Exit Full Screen <AiOutlineFullscreenExit />
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default VideoStreamingComponent;