import { useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import { Row, Col } from "react-bootstrap";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskMode, TaskType } from "@heygen/streaming-avatar";
import TabsComponent from "./TabsComponent";
import VideoStreamingComponent from "./VideoStreamingComponent";
const RobiIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/RobiAiLogo.png";
import { presentationData } from "./demoObj";
import { getAccessTokenHeygen } from "../PresentationDisruption/utils/getAccessTokenHeygen";
import { useAuth } from "src/hooks/useAuth";

const RobiStudentAdvisor = () => {

  const [stream, setStream] = useState<MediaStream>(null);
  const avatar = useRef(null);
  const mediaStream = useRef<HTMLVideoElement>(null);
  const [initialized, setInitialized] = useState(false); // Track initialization
  const [sessionLoading, setSessionLoading] = useState(false);
  const [transcript, setTranscript] = useState<{ speaker: string; text: string }[]>([]);
  const avatarMessageBuffer = useRef("");
  const userMessageBuffer = useRef("");
  const [loading, setLoading] = useState(false)
  const { ThemeSettings } = useAuth();

  async function startPresentation() {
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

    avatar.current.on(StreamingEvents.USER_TALKING_MESSAGE, (message) => {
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
      handleSpeak(`Hi! I'm Booker. your Student Advisor. Let me know how I can assist you today.`)

      setStream(event.detail);
    });
    avatar.current?.on(StreamingEvents.USER_START, (event) => {
    });
    avatar.current?.on(StreamingEvents.USER_STOP, (event) => {
    });

    const res = await avatar.current.createStartAvatar({
      quality: AvatarQuality.High,
      avatarName: ThemeSettings?.presentation_ai?.avatar_id ?? 'Judy_Lawyer_Sitting2_public',
      knowledgeId: "138c9e210670455e8057a0307eefa2cc",
      voice: {
        rate: 1.2,
      },
    });
    await avatar.current.startVoiceChat({
      useSilencePrompt: true,
    });
  }

  async function handleSpeak(text) {
    await avatar.current
      .speak({ text: text, task_type: TaskType.REPEAT, taskMode: TaskMode.SYNC })
      .catch((e) => { });
  }

  async function stop(isError) {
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
      <div className="mt-xl-3 p-2">
        <div className="d-flex gap-3 align-items-center mt-xl-4">
          <img fetchPriority="high"  src={RobiIcon} alt="Robi Icon" className={Styles.RobiLogo} />
          <Heading label="Student Advisor" variant="heading1" />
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

export default RobiStudentAdvisor;
