import { useCallback, useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import { Row, Col } from "react-bootstrap";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskMode, TaskType } from "@heygen/streaming-avatar";
import TabsComponent from "./TabsComponent";
import VideoStreamingComponent from "./VideoStreamingComponent";
const RobiIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/RobiAiLogo.png";
import { presentationData } from "./demoObj";
import { getAccessTokenHeygen } from "../PresentationDisruption/utils/getAccessTokenHeygen";
import { useTutorAI } from "src/hooks/form/useTutorAI";
import { useSearchParams } from "react-router-dom";
import { handleEmptyPresentation } from "src/store/apps/tutorAI";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { useAuth } from "src/hooks/useAuth";
import { toast } from "react-toastify";
import instance from "src/Services/http.service";
import { TranscriptEntry } from "./types";
let isConversationState = false

const getSpeechRecognitionCtor = (): (new () => any) | null => {
  const w = window as unknown as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
};

const RobiTutor = () => {
  const [param] = useSearchParams();
  const paramQuestion = param.get("question");
  const [stream, setStream] = useState<MediaStream>(null);
  const avatar = useRef(null);
  const mediaStream = useRef<HTMLVideoElement>(null);
  const [initialized, setInitialized] = useState(false); // Track initialization
  const [sessionLoading, setSessionLoading] = useState(false);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const avatarMessageBuffer = useRef("");
  const recognitionRef = useRef<any>(null);
  const autoRestartRef = useRef(false);
  const lastFinalTranscriptRef = useRef("");
  const avatarSpeakingRef = useRef(false);
  const isProcessingRef = useRef(false);
  const [dummySessionId, setDummySessionId] = useState("tutor-ai-session-" + Date.now())
  const [isListening, setIsListening] = useState(false);

  const [extractUploadedFile, setExtractUploadedFile] = useState('')
  const [loading, setLoading] = useState(false)
  const {
    store,
    askInitialQuery,
    generateVisualExplaination
  } = useTutorAI(null)
  const { user, ThemeSettings } = useAuth();
  const dispatch = useDispatch<AppDispatch>()

  async function generateKnowledgebaseHandler(question: any) {
    await askInitialQuery({
      question: question,
      user_id: user?._id,
      business_id: user?.businessId,
      sessionKey: dummySessionId
    })
  }

  async function solveContinueQuery(query: any) {

  }
  const extractResponseText = useCallback((response: any): string => {
    if (!response) return '';
    if (typeof response === 'string') return response;

    const content = response?.content;
    if (typeof content === 'string') return content;
    if (Array.isArray(content)) {
      for (const part of content) {
        if (!part) continue;
        if (typeof part === 'string' && part.trim()) return part.trim();
        if (typeof part?.text === 'string' && part.text.trim()) return part.text.trim();
        if (typeof part?.value === 'string' && part.value.trim()) return part.value.trim();
      }
    }

    const toolOutput = response?.data?.toolOutput;
    if (toolOutput) {
      if (typeof toolOutput?.message === 'string' && toolOutput.message.trim()) {
        return toolOutput.message.trim();
      }
      if (Array.isArray(toolOutput?.suggestions)) {
        return toolOutput.suggestions
          .filter((item: any) => typeof item === 'string' && item.trim())
          .join('\n');
      }
    }

    return '';
  }, []);

  const handleSpeak = useCallback(async (text: string) => {
    if (!text?.trim() || !avatar.current) return;
    avatarSpeakingRef.current = true;
    await avatar.current
      .speak({ text: text.trim(), task_type: TaskType.REPEAT, taskMode: TaskMode.SYNC })
      .catch((error: any) => console.error('Speech playback failed', error));
  }, []);

  const handleLLM = useCallback(async (userMsg: string) => {
    const trimmed = userMsg.trim();
    if (!trimmed) return;

    if (!avatar.current) {
      toast.error('Tutor session is not ready yet.');
      return;
    }
    if (isProcessingRef.current) {
      toast.info('Tutor is already crafting a response.');
      return;
    }

    isProcessingRef.current = true;

    try {
      try {
        await avatar.current.interrupt();
      } catch (_) { }

      let response = await instance.post('/tutor-ai/askquery', {
        question: trimmed,
        user_id: user?._id,
        business_id: user?.businessId,
        sessionKey: dummySessionId
      })

      console.log('response....', response?.data?.data?.reply)
      let message = response?.data?.data?.reply || 'Something went wrong'
      const answerText = extractResponseText(message);

      console.log('answer tet...', answerText)
      if (answerText) {
        await handleSpeak(answerText);
      } else {
        toast.error('Tutor could not generate a response.');
      }
    } catch (error) {
      console.error('LLM error', error);
      toast.error('Failed to fetch tutor response. Please try again.');
    } finally {
      isProcessingRef.current = false;
    }
  }, [ThemeSettings?.tutor_ai?.tutor_ai_knowledgebase_id, extractResponseText, handleSpeak, user?.businessId, user?._id]);

  const stopRecognition = useCallback(({
    immediate = false,
    destroy = false,
  }: { immediate?: boolean; destroy?: boolean } = {}) => {
    const rec = recognitionRef.current;
    if (!rec) {
      setIsListening(false);
      return;
    }

    autoRestartRef.current = false;

    if (destroy) {
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      rec.onspeechstart = null;
    }

    try {
      immediate ? rec.abort() : rec.stop();
    } catch (_) { }

    if (destroy) {
      recognitionRef.current = null;
      lastFinalTranscriptRef.current = '';
    }

    setIsListening(false);
  }, []);

  const handleUserMessage = useCallback(async (message: string) => {
    const trimmed = message.trim();
    if (!trimmed) return;

    if (!stream || !initialized) {
      toast.error('Start the tutor session before asking a question.');
      return;
    }

    setTranscript((prev) => {
      const lastEntry = prev[prev.length - 1];
      if (lastEntry?.speaker === 'You' && lastEntry.text?.trim() === trimmed) {
        return prev;
      }
      return [...prev, { speaker: 'You', text: trimmed }];
    });

    await handleLLM(trimmed);

    if (recognitionRef.current) {
      stopRecognition({ immediate: true, destroy: true });
    }
  }, [handleLLM, initialized, stopRecognition, stream]);

  const initRecognition = useCallback(() => {
    if (recognitionRef.current) {
      autoRestartRef.current = true;
      setIsListening(true);
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      toast.error('Speech recognition is not supported in this browser.');
      return;
    }

    const rec: any = new Ctor();
    rec.lang = 'en-US';
    rec.continuous = true;
    rec.interimResults = true;

    autoRestartRef.current = true;
    lastFinalTranscriptRef.current = '';

    rec.onspeechstart = () => {
      if (avatarSpeakingRef.current && avatar.current) {
        avatar.current.interrupt().catch(() => { });
      }
    };

    rec.onresult = (event: any) => {
      const results = Array.from(event.results).slice(event.resultIndex);
      results.forEach((res: any) => {
        const txt = res[0]?.transcript?.trim();
        if (!txt) return;
        if (res.isFinal) {
          if (lastFinalTranscriptRef.current === txt) return;
          lastFinalTranscriptRef.current = txt;
          handleUserMessage(txt);
        }
      });
    };

    rec.onerror = (error: any) => {
      console.error('Speech recognition error', error?.error || error);
      if (!autoRestartRef.current) return;
      try {
        rec.stop();
        rec.start();
      } catch (_) { }
    };

    rec.onend = () => {
      if (!autoRestartRef.current) return;
      try {
        rec.start();
      } catch (_) { }
    };

    recognitionRef.current = rec;
    try {
      rec.start();
      setIsListening(true);
    } catch (error) {
      console.error('Unable to start speech recognition', error);
      toast.error('Unable to access the microphone. Please check permissions and try again.');
    }
  }, [handleUserMessage]);

  const startListening = useCallback(() => {
    if (isListening) return;
    if (!stream || !initialized) {
      toast.error('Start the tutor session before enabling voice input.');
      return;
    }
    initRecognition();
  }, [initRecognition, initialized, isListening, stream]);

  const stopListening = useCallback(() => {
    if (!isListening) return;
    stopRecognition({ immediate: true, destroy: true });
  }, [isListening, stopRecognition]);

  const startPresentation = async (firstTranscript: string) => {
    setLoading(true)
    let token = await getAccessTokenHeygen()
    avatar.current = new StreamingAvatar({ token: token });
    avatar.current.on(StreamingEvents.AVATAR_START_TALKING, () => {
      avatarSpeakingRef.current = true;
    });
    avatar.current.on(StreamingEvents.AVATAR_STOP_TALKING, () => {
      avatarSpeakingRef.current = false;
    });
    avatar.current.on(StreamingEvents.STREAM_DISCONNECTED, () => {
      stopListening();
      stop();
    });
    avatar.current.on(StreamingEvents.AVATAR_TALKING_MESSAGE, (message) => {
      const msg = message.detail?.message?.trim();
      if (msg) { avatarMessageBuffer.current += msg + " "; }
    });
    avatar.current.on(StreamingEvents.AVATAR_END_MESSAGE, async () => {
      const finalMessage = avatarMessageBuffer.current.trim();

      if (!finalMessage) {
        avatarMessageBuffer.current = "";
        return;
      }

      avatarMessageBuffer.current = "";

      let entryIndex = -1;

      setTranscript((prev) => {
        entryIndex = prev.length;
        return [
          ...prev,
          {
            speaker: "Robbie",
            text: finalMessage,
            stepsFetching: true,
          },
        ];
      });

      try {
        const visualData = await generateVisualExplaination({ transcript: finalMessage });
        const steps = Array.isArray(visualData?.visual_steps) ? visualData.visual_steps : null;

        setTranscript((prev) =>
          prev.map((entry, idx) =>
            idx === entryIndex
              ? {
                ...entry,
                steps,
                stepsFetching: false,
              }
              : entry
          )
        );
      } catch (error) {
        console.error('Failed to fetch visual explanation', error);
        setTranscript((prev) =>
          prev.map((entry, idx) =>
            idx === entryIndex
              ? {
                ...entry,
                steps: null,
                stepsFetching: false,
              }
              : entry
          )
        );
      }
    });
    avatar.current?.on(StreamingEvents.STREAM_READY, async (event: any) => {
      setLoading(false)
      await handleSpeak(`Hi! I'm Booker. your AI Tutor. Let's break it down your query.`)
      await handleSpeak(firstTranscript)

      isConversationState = true
      setStream(event.detail);
    });
    avatar.current?.on(StreamingEvents.USER_START, () => {
      // intentionally empty
    });
    avatar.current?.on(StreamingEvents.USER_STOP, () => {
      // intentionally empty
    });
    await avatar.current.createStartAvatar({
      quality: AvatarQuality.High,
      avatarName: ThemeSettings?.tutor_ai?.pose_id ?? 'Judy_Teacher_Sitting_public',
      knowledgeId: ThemeSettings?.tutor_ai?.tutor_ai_knowledgebase_id ?? '75478047e64745dda774d860ea710379',
      activityIdleTimeout: 1000
    });
    setSessionLoading(true)
    try {
      setInitialized(true); // Set initialized to true
    } catch (error) {
      setSessionLoading(false)
      console.log(error, "error in catch");
    }
  }

  const stop = async (_isError: any = false) => {
    stopListening();
    await avatar.current?.stopAvatar().then(() => {
      setStream(null)
      if (mediaStream.current) {
        mediaStream.current.srcObject = null;
      }
    }).catch((err) => {
      console.log(err)
    })
    isConversationState = false
    dispatch(handleEmptyPresentation())
  }

  const initiateHeygenHandleSpeakHandler = useCallback(() => {
    if (!sessionLoading && stream && initialized) {
      setLoading(false)
    }
  }, [initialized, sessionLoading, stream]);

  const askHeygenQuestion = async (questionText: string) => {
    if (!questionText) return;
    await handleUserMessage(questionText);
  }

  useEffect(() => {
    initiateHeygenHandleSpeakHandler()
  }, [initiateHeygenHandleSpeakHandler])

  useEffect(() => {
    if (stream && mediaStream.current) {
      mediaStream.current.srcObject = stream;
      mediaStream.current.onloadedmetadata = () => {
        mediaStream.current!.play();
        setSessionLoading(false)
      };
    }
  }, [mediaStream, stream]);

  useEffect(() => {
    return () => {
      dispatch(handleEmptyPresentation())
      avatarMessageBuffer.current = ''
      setTranscript([])
      stopRecognition({ immediate: true, destroy: true });
    }
  }, [dispatch, stopRecognition]);

  useEffect(() => {
    if (store.transcript !== '' && !stream) {
      startPresentation(store.transcript)
    }
    //@ts-ignore
  }, [store.transcript])

  return (
    <>
      <div className={Styles.TutorAiMainWrapper}>
        <div className="d-flex gap-3 align-items-center">
          <img fetchPriority="high" decoding="async"src={RobiIcon} alt="Robi Icon" className={Styles.RobiLogo} />
          <Heading label="Tutor" variant="heading1" />
        </div>
        <div className={Styles.TutorAiWrapper}>
          <Row>
            <Col md={12}>
              <VideoStreamingComponent
                mediaStream={mediaStream}
                stream={stream}
                initialized={initialized}
                stop={stop}
                startPresentation={startPresentation}
                presentationData={ThemeSettings?.tutor_ai?.videoPoster ? ThemeSettings?.tutor_ai : presentationData}
                sessionLoading={sessionLoading}
                loading={loading}
                isListening={isListening}
                startListening={startListening}
                stopListening={stopListening}
              />
              <TabsComponent
                generateKnowledgebaseHandler={generateKnowledgebaseHandler}
                transcript={transcript}
                setTranscript={setTranscript}
                mediaStream={mediaStream}
                stream={stream}
                sessionLoading={sessionLoading}
                initialized={initialized}
                stop={stop}
                setExtractUploadedFile={setExtractUploadedFile}
                paramQuestion={paramQuestion}
                askHeygenQuestion={askHeygenQuestion}
                handleLLM={handleLLM}
                loading={loading}
                setLoading={setLoading}
              />
            </Col>
          </Row>
        </div>
      </div>
    </>
  );
};

export default RobiTutor;
