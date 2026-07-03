import { useEffect, useRef, useState } from "react";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskMode, TaskType } from "@heygen/streaming-avatar";
import VideoStreamingComponent from "./VideoStreamingComponent";
import { presentationData } from "./demoObj";
import { domainConfig } from "src/hooks/useDomainConfig";
import { getAccessTokenHeygen } from "../PresentationDisruption/utils/getAccessTokenHeygen";

let startWithVapiState = false
interface IknowledgeBase {
  knowledgeBase?:string;
  workspaceId?:string;
  workspaceFolderId?:string;
  hasJoined?:boolean;
}

const RobiSalesConsultant = ({knowledgeBase , workspaceId, workspaceFolderId, hasJoined}:IknowledgeBase) => {

  const [stream, setStream] = useState<MediaStream>(null);
  const avatar = useRef(null);
  const mediaStream = useRef<HTMLVideoElement>(null);
  const [initialized, setInitialized] = useState(false); // Track initialization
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
        setTranscript((prev) => [...prev, { speaker: "Client", text: finalMessage }]);
        userMessageBuffer.current = "";
      }
    });
    
    avatar.current?.on(StreamingEvents.STREAM_READY, (event) => {
      setLoading(false)
      handleSpeak(`"Hi, and welcome to ${domainConfig.brandName}. I’m excited to be here with you today and explore how we can support your goals. To kick things off—what are some of the challenges you’re currently facing that might be slowing down growth… or maybe even keeping you up at night?"`)

      setStream(event.detail);
    });
    avatar.current?.on(StreamingEvents.USER_START, (event) => {
    });
    avatar.current?.on(StreamingEvents.USER_STOP, (event) => {
    });
    const res = await avatar.current.createStartAvatar({
      quality: AvatarQuality.High,
      avatarName: 'Rika_Chair_Sitting_public',
      knowledgeBase: presentationData.GeneralKnowledgeBase + knowledgeBase,
      voice: {
        rate: 1.2,
      },
    });
    setSessionLoading(true)
    await avatar.current.startVoiceChat({
      useSilencePrompt: true,
    });

    try {
      
      setInitialized(true); // Set initialized to true
    } catch (error) {
      setSessionLoading(false)
      console.log(error, "error in catch");
    }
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
          initialized={initialized}
          stop={stop}
          startPresentation={startPresentation}
          presentationData={presentationData}
          sessionLoading={sessionLoading}
          loading={loading}
          transcript={transcript}
          setTranscript={setTranscript}
          workspaceId={workspaceId}
          workspaceFolderId={workspaceFolderId}
        />
    </>
  );
};

export default RobiSalesConsultant;
