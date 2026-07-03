import { useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import { Row, Col } from "react-bootstrap";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskMode, TaskType, VoiceEmotion } from "@heygen/streaming-avatar";
import TabsComponent from "./TabsComponent";
import VideoStreamingComponent from "./VideoStreamingComponent";
import { presentationData } from "./demoObj";
import { getAccessTokenHeygen } from "../PresentationDisruption/utils/getAccessTokenHeygen";
import { getChatResponse } from "./openai-assistant";
import axios from "axios";
import { useAuth } from "src/hooks/useAuth";
import { useAppSelector } from "src/store";
const RobiIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/robi-blue-icon.png";


const getSpeechRecognitionCtor = (): (new () => any) | null => {
  const w = window as unknown as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
};


const RobiConsultant = () => {

    const { permission, user } = useAuth();
  const [stream, setStream] = useState<MediaStream>(null);
  const avatar = useRef(null);
  const mediaStream = useRef<HTMLVideoElement>(null);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [loading, setLoading] = useState(false)
  const [transcript, setTranscript] = useState<{ speaker: string; text: string }[]>([]);
  const avatarMessageBuffer = useRef("");
  const userMessageBuffer = useRef("");
  const recognitionRef = useRef(null);
  const avatarSpeakingRef = useRef(false);

  /* ----------------- SpeechRecognition ----------------- */

  async function startPresentation() {

    setLoading(true)
    let token = await getAccessTokenHeygen()
    avatar.current = new StreamingAvatar({ token: token });
    avatar.current.on(StreamingEvents.AVATAR_START_TALKING, (e) => {
      avatarSpeakingRef.current = true;
    });
    avatar.current.on(StreamingEvents.AVATAR_STOP_TALKING, (e) => {
      avatarSpeakingRef.current = false;
    });
    avatar.current.on(StreamingEvents.STREAM_DISCONNECTED, () => {
      stop(false);
    });
    avatar.current?.on(StreamingEvents.STREAM_READY, (event) => {
      setLoading(false)
      handleSpeak(`Hi, I'm Robert—though my friends call me Robbie. I'm here to help you achieve your business objectives. How can I help?`)
      setStream(event.detail);
    });
    avatar.current.on(StreamingEvents.AVATAR_TALKING_MESSAGE, (message) => {
      const msg = message?.detail?.message?.trim();
      if (msg) { avatarMessageBuffer.current += msg + " "; }
    });
    avatar.current.on(StreamingEvents.AVATAR_END_MESSAGE, () => {
      const finalMessage = avatarMessageBuffer?.current.trim();
      if (finalMessage) {
        setTranscript((prev) => [...prev, { speaker: "Robbie", text: finalMessage }]);
        avatarMessageBuffer.current = "";
      }
    });
    avatar.current.on(StreamingEvents.USER_TALKING_MESSAGE, (message) => {
      const msg = message?.detail?.message?.trim();
      if (msg) { userMessageBuffer.current += msg + " "; }
    });
    avatar.current.on(StreamingEvents.USER_END_MESSAGE, () => {
      const finalMessage = userMessageBuffer?.current.trim();
      if (finalMessage) {
        setTranscript((prev) => [...prev, { speaker: "You", text: finalMessage }]);
        userMessageBuffer.current = "";
      }
    });
    avatar.current?.on(StreamingEvents.USER_START, (event) => {

      console.log(">>>>> User started talking:", event);
    });
    avatar.current?.on(StreamingEvents.USER_STOP, (event) => {
      console.log(">>>>> User stopped talking:", event);
    });
    const res = await avatar.current.createStartAvatar({
      quality: AvatarQuality.High,
      avatarName: '119e594696d44a91a4e33f8660780fec',
      knowledgeId: '7b23ad64d5304de0a2583819cedc7c1a',
      voice: {
        rate: 1.2,
        emotion: VoiceEmotion.SERIOUS,
      },
      activityIdleTimeout:500
    });
    await avatar.current.startVoiceChat({
      useSilencePrompt: true,
    });
  }

  async function handleSpeak(text) {
    console.log('text', text)
    if (!avatar.current) return;
    avatarSpeakingRef.current = true;
    // await avatar.current
    await avatar.current
      .speak({ text: text, task_type: TaskType.REPEAT, taskMode: TaskMode.SYNC })
      .catch((e) => { });
    }
  
  async function stop(isError) {
    if (!isError) {
      await avatar.current.stopAvatar().then(() => {
        setStream(null)
        mediaStream.current.srcObject = null
      }).catch((err) => {
        console.log(err)
      })
    } else {
      setTimeout(() => {
        if (!sessionLoading && stream) {
        }
      }, 5000)
    }
  }

  useEffect(() => {
    if (stream && mediaStream?.current) {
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

  console.log('store...', user.businessId)
  console.log('store...', user._id)

  return (
    <>
      <div className="mt-xl-1 mb-xl-4 p-2">
        <div className="d-flex gap-3 align-items-center mt-xl-2">
          <img fetchPriority="high" decoding="async"src={RobiIcon} alt="Robi Icon" className={Styles.RobiLogo}/>
          <Heading label="Management Consultant" variant="heading1" />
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

export default RobiConsultant;
