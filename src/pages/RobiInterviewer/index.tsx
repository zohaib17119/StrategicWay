import { useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import { Row, Col } from "react-bootstrap";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskMode, TaskType } from "@heygen/streaming-avatar";
import VideoStreamingComponent from "./VideoStreamingComponent";
const RobiIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/robi-blue-icon.png";
import { presentationData } from "./demoObj";
import { getAccessTokenHeygen } from "../PresentationDisruption/utils/getAccessTokenHeygen";
import { domainConfig } from "src/hooks/useDomainConfig";

let startWithVapiState = false

interface IknowledgeBase {
  knowledgeBase?:string;
  hasJoined?:boolean;
}

const RobiInterviewer = ({knowledgeBase , hasJoined}:IknowledgeBase) => {

  const [stream, setStream] = useState<MediaStream>(null);
  const avatar = useRef(null);
  const mediaStream = useRef<HTMLVideoElement>(null);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [transcript, setTranscript] = useState<{ speaker: string; text: string }[]>([]);

  const avatarMessageBuffer = useRef(""); 
  const userMessageBuffer = useRef(""); 
  
  const [loading, setLoading] = useState(false)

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
        setTranscript((prev) => [...prev, { speaker: "Robi", text: finalMessage }]);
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
        setTranscript((prev) => [...prev, { speaker: "Candidate", text: finalMessage }]);
        userMessageBuffer.current = "";
      }
    });
    
    avatar.current?.on(StreamingEvents.STREAM_READY, (event) => {
      setLoading(false)
      handleSpeak(`"Hi, welcome to your ${domainConfig.brandName} interview! I'm looking forward to our conversation today."`)

      setStream(event.detail);
    });
    avatar.current?.on(StreamingEvents.USER_START, (event) => {
    });
    avatar.current?.on(StreamingEvents.USER_STOP, (event) => {
    });
    const res = await avatar.current.createStartAvatar({
      quality: AvatarQuality.High,
      avatarName: 'Judy_Lawyer_Sitting2_public',
      knowledgeBase: presentationData.GeneralKnowledgeBase + knowledgeBase,
      voice: {
        rate: 1.2,
      },
    });
    await avatar.current.startVoiceChat({
      useSilencePrompt: true,
    });

    try {
      
    } catch (error) {
      console.log(error, "error in catch");
    }
  }

  async function handleInterrupt() {
    if (!avatar.current) {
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
        if (!sessionLoading && stream) {
        }
      }, 5000)
    }
  }
  


  const initiateHeygenHandleSpeakHandler = async () => {
    if (!sessionLoading && stream) {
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
    if (hasJoined) {
      startPresentation();
    }
  }, [hasJoined]);

  useEffect(() => {
    return () => {
      stop(false)
    }
  }, []);


  return (
    <>
        <VideoStreamingComponent
          mediaStream={mediaStream}
          stream={stream}
          stop={stop}
          startPresentation={startPresentation}
          presentationData={presentationData}
          loading={loading}
          transcript={transcript}
          setTranscript={setTranscript}
        />
    </>
  );
};

export default RobiInterviewer;
