import { useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import { Row, Col } from "react-bootstrap";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskMode, TaskType, VoiceEmotion } from "@heygen/streaming-avatar";
import TabsComponent from "./TabsComponent";
import VideoStreamingComponent from "./VideoStreamingComponent";
const RobiIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/RobiAiLogo.png";
import { presentationData } from "./demoObj";
import { getAccessTokenHeygen } from "../PresentationDisruption/utils/getAccessTokenHeygen";
import { useAuth } from "src/hooks/useAuth";
import { domainConfig } from "src/hooks/useDomainConfig";

let startWithVapiState = false

const RobbieSupport = () => {

  const [stream, setStream] = useState<MediaStream>(null);
  const avatar = useRef(null);
  const mediaStream = useRef<HTMLVideoElement>(null);
  const [initialized, setInitialized] = useState(false); // Track initialization
  const [sessionLoading, setSessionLoading] = useState(false);
  const [transcript, setTranscript] = useState<{ speaker: string; text: string }[]>([]);

  const avatarMessageBuffer = useRef("");
  const userMessageBuffer = useRef("");

  const [vapiHasError, setVapiHasError] = useState(false)
  const [loading, setLoading] = useState(false)
  const { ThemeSettings } = useAuth();

  async function startPresentation() {
    const knowledgebase = ThemeSettings?.advisor?.knowledgebase ?? 'c70f9a58abe047cf9bb44c9db1e89527';
    setLoading(true)
    let token = await getAccessTokenHeygen()
    avatar.current = new StreamingAvatar({ token: token });
    avatar.current.on(StreamingEvents.AVATAR_START_TALKING, (e) => {
    });
    avatar.current.on(StreamingEvents.AVATAR_STOP_TALKING, (e) => {
    });
    avatar.current.on(StreamingEvents.STREAM_DISCONNECTED, () => {
      stop(false);
    });

    avatar.current.on(StreamingEvents.AVATAR_TALKING_MESSAGE, (message) => {
      const msg = message.detail?.message?.trim();
      if (msg) { avatarMessageBuffer.current += msg + " "; }
    });

    avatar.current.on(StreamingEvents.AVATAR_END_MESSAGE, () => {
      const finalMessage = avatarMessageBuffer.current.trim();

      if (finalMessage) {
        setTranscript((prev) => [...prev, { speaker: "Robbie", text: finalMessage }]);
        avatarMessageBuffer.current = "";
      }
    });

    avatar.current.on(StreamingEvents.USER_TALKING_MESSAGE, (message: any) => {
      const msg = message.detail?.message?.trim();
      if (msg) { userMessageBuffer.current += msg + " "; }
    });

    avatar.current.on(StreamingEvents.USER_END_MESSAGE, () => {
      const finalMessage = userMessageBuffer.current.trim();

      if (finalMessage) {
        setTranscript((prev) => [...prev, { speaker: "You", text: finalMessage }]);
        userMessageBuffer.current = "";
      }
    });

    avatar.current?.on(StreamingEvents.STREAM_READY, (event) => {
      setLoading(false)
      handleSpeak(`Hi there! I'm your Customer Support Specialist. How can I help enhance your experience with ${domainConfig.brandName} today?`)

      setStream(event.detail);
    });
    avatar.current?.on(StreamingEvents.USER_START, (event) => {
    });
    avatar.current?.on(StreamingEvents.USER_STOP, (event) => {
    });
    const res = await avatar.current.createStartAvatar({
      quality: AvatarQuality.High,
      avatarName: 'June_HR_public',
      knowledgeId: knowledgebase,
      voice: {
        rate: 1.2,
        emotion: VoiceEmotion.SERIOUS,
      },
    });
    await avatar.current.startVoiceChat({
      useSilencePrompt: true,
    });
  }

  async function handleInterrupt() {
    if (!initialized || !avatar.current) {
      // need to implement toast for warning.
      return;
    }
    await avatar.current?.interrupt().catch((e) => {
      // need to implement toast for warning.
    });
  }

  async function handleSpeak(text) {
    await avatar.current
      .speak({ text: text, task_type: TaskType.REPEAT, taskMode: TaskMode.SYNC })
      .catch((e) => { });
  }

  async function stop(isError) {
    startWithVapiState = false
    if (!isError) {

      await avatar.current.stopAvatar().then(() => {
        setStream(null)
        mediaStream.current.srcObject = null;

      }).catch((err) => {
        console.log(err)
      })
    } else {
      setTimeout(() => {
        if (!sessionLoading && stream && initialized) {
        }
      }, 5000)
    }
  }



  const initiateHeygenHandleSpeakHandler = async () => {
    if (!sessionLoading && stream && initialized) {
      setLoading(false)
    }
  }

  useEffect(() => {
    initiateHeygenHandleSpeakHandler()
  }, [sessionLoading])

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
      stop(false)
    }
  }, []);


  return (
    <>
      <div className="mt-xl-1 mb-xl-4 p-2">
        <div className="d-flex gap-3 align-items-center mt-xl-1">
          <img fetchPriority="high" decoding="async" src={RobiIcon} alt="Robi Icon" className={Styles.RobiLogo} />
          <Heading label="Customer Support" variant="heading1" />
        </div>

        <br />
        <Row>
          <Col md={12} lg={12} xl={12} className={Styles.leftSide}>
            <div>
              <div className={Styles.learningCreate}>
                <Row>
                  <Col md={12}>
                    <VideoStreamingComponent
                      mediaStream={mediaStream}
                      stream={stream}
                      stop={stop}
                      startPresentation={startPresentation}
                      vapiHasError={vapiHasError}
                      presentationData={presentationData}
                      loading={loading}
                    />
                    <TabsComponent
                      transcript={transcript}
                      setTranscript={setTranscript}
                    />
                  </Col>
                </Row>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default RobbieSupport;
