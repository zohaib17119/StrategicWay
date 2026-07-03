import { useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import { Row, Col } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskMode, TaskType, VoiceEmotion } from "@heygen/streaming-avatar";
import TabsComponent from "./TabsComponent";
import VideoStreamingComponent from "./VideoStreamingComponent";
import { demoObj } from "./demoObj";
import { usePresentationDisruption } from "src/hooks/form/usePresentationDisruption";
import { getAccessTokenHeygen } from "../PresentationDisruption/utils/getAccessTokenHeygen";

let startWithVapiState = false
let lessonScript = ''
let lessonTitle = ''

const PresentationDisruption = () => {

  const [param] = useSearchParams();
  const {
  } = usePresentationDisruption(null);
  const presentationType = param.get("presentation-type");
  const presentationData = demoObj[presentationType]

  const [stream, setStream] = useState<MediaStream>(null);
  const avatar = useRef(null);
  const [heygenAppear, setHengenAppear] = useState(false);
  const mediaStreamAvatar = useRef<HTMLVideoElement>(null);
  const mediaStreamPresentationVideo = useRef(null);
  const [initialized, setInitialized] = useState(false); // Track initialization
  const [sessionLoading, setSessionLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [end, setEnd] = useState(false)
  const [slideIndex, setSlideIndex] = useState(0)
  const [videos, setVideos] = useState([])
  const [selectedTime, setSelectedTime] = useState(0)
  const [vapiHasError, setVapiHasError] = useState(false)

  const changeSlide = (index) => {
    setSlideIndex(index)
  }

  const hasStarted = useRef(false);

  async function startPresentation() {
    let token = await getAccessTokenHeygen()
    if (hasStarted.current) return;
    hasStarted.current = true;

    avatar.current = new StreamingAvatar({ token: token });

    avatar.current.on(StreamingEvents.AVATAR_START_TALKING, (e) => {
    });
    avatar.current.on(StreamingEvents.AVATAR_STOP_TALKING, (e) => {
    });
    avatar.current.on(StreamingEvents.STREAM_DISCONNECTED, () => {
      hasStarted.current = false;
      setHengenAppear(false)
      setIsPlaying(true)
      const videoElement = mediaStreamPresentationVideo.current;
      if (videoElement) {
        videoElement.src = videos[videos?.length - 1].videoUrl;
        if (isPlaying) {
          videoElement.play()
        }
      }
      videoElement.addEventListener("ended", handleVideoEnd);
    });
    avatar.current?.on(StreamingEvents.STREAM_READY, (event) => {
      setStream(event.detail);
      handleSpeak(`Thank you for engaging with the presentation. To start the Q and A, I’d like to ask: Was there a particular topic or insight that stood out to you? Perhaps something you feel AI could help address or enhance within your organization? I'd love to explore how we can tailor these solutions further to meet your goals.`)
      setInitialized(true);
    });
    avatar.current?.on(StreamingEvents.USER_START, (event) => {
    });
    avatar.current?.on(StreamingEvents.USER_STOP, (event) => {
    });

    const res = await avatar.current.createStartAvatar({
      quality: AvatarQuality.High,
      avatarName: presentationData?.heygenAvatarId,
      knowledgeBase: presentationData?.knowledgebase, // your customized prompt content
      voice: {
        rate: 1.2, // 0.5 ~ 1.5
        emotion: VoiceEmotion.SERIOUS,
      },
    });
    await avatar.current.startVoiceChat({
      useSilencePrompt: true, // the default is false. true means you will receive silence prompts.
    });
    
    try {
      setStream(avatar.current.mediaStream);
    } catch (error) {
      console.log(error, "error in catch");
    }
  }

  async function handleSpeak(text) {
    await avatar.current
      .speak({ text: text, taskType: TaskType.REPEAT, taskMode: TaskMode.SYNC })
      .catch((e) => { });
  }

  async function stop() {
    await avatar.current.stopAvatar().then(() => {
      setStream(null)
      mediaStreamAvatar.current.srcObject = null
    }).catch((err) => {
      console.log(err)
    })
  }

  const handleVideoEnd = () => {
    if (videos?.length > 0) {
      if (slideIndex < videos?.length) {
        setSlideIndex(slideIndex + 1);
      } else if (slideIndex == videos?.length) {
        setIsPlaying(false); // Stop playback when all videos are played
        setSlideIndex(1)
      }
    }
  };

  useEffect(() => {
    if (videos?.length > 0) {
      const videoElement = mediaStreamPresentationVideo.current;
      if (slideIndex != videos?.length) {
        if (videoElement) {
          videoElement.src = videos[slideIndex - 1].videoUrl;
          if (isPlaying) {
            videoElement.play()
          }
          // Add event listener for video end
          videoElement.addEventListener("ended", handleVideoEnd);
        }
      }
      return () => {
        if (videoElement) {
          videoElement.removeEventListener("ended", handleVideoEnd);
        }
      };
    }
  }, [slideIndex, videos]);

  useEffect(() => {
    if (stream && mediaStreamAvatar.current) {
      mediaStreamAvatar.current.srcObject = stream;
      mediaStreamAvatar.current.onloadedmetadata = () => {
        mediaStreamAvatar.current!.play();
        setSessionLoading(false)
      };
    }
  }, [mediaStreamAvatar, stream]);

  return (
    <>
      <div className="mt-3">
        <Heading label="Interactive Presentations" variant="heading1" customClasses="mb-3" />

        <br />
        <Row>
          <Col md={12} lg={12} xl={12} className={Styles.leftSide}>
            <div>
              <div className={Styles.learningCreate}>
                <Row>
                  <Col md={12}>
                    <VideoStreamingComponent
                      mediaStream={mediaStreamAvatar}
                      stream={stream}
                      initialized={initialized}
                      stop={stop}
                      startPresentation={startPresentation}
                      handleSpeak={handleSpeak}
                      end={end}
                      slideIndex={slideIndex}
                      vapiHasError={vapiHasError}
                      presentationData={presentationData}
                      setEnd={setEnd}
                      selectedTime={selectedTime}
                    />
                    <TabsComponent
                      runningScript={lessonScript}
                      lessonTitle={lessonTitle}
                      isVapiStart={startWithVapiState}
                      changeSlide={changeSlide}
                      presentationData={presentationData}
                      setSelectedTime={setSelectedTime}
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

export default PresentationDisruption;
