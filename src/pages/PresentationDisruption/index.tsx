import { useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import { Row, Col } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskMode, TaskType } from "@heygen/streaming-avatar";
import TabsComponent from "./TabsComponent";
import VideoStreamingComponent from "./VideoStreamingComponent";
import { usePresentationDisruption } from "src/hooks/form/usePresentationDisruption";
import { getAccessTokenHeygen } from "./utils/getAccessTokenHeygen";
import { useAppSelector } from "src/store";
import Music from './audio/building_bridges.mp3'
import SkeletonLoading from "src/components/SkeletonLoading";
import PresentationScreenSkeleton from "src/components/SkeltonLoaders/PresentationScreenSkeleton";


const RobiPresentation = () => {
  const [param] = useSearchParams();
  const presentationId = param.get("presentation-id");
  const {
    store,
    GetPresentation,
    GetPresentationStatus,
    GetPresentationVideoSlides
  } = usePresentationDisruption(null);

  const [stream, setStream] = useState<MediaStream>(null);
  const avatar = useRef(null);
  const mediaStreamAvatar = useRef<HTMLVideoElement>(null);
  const mediaStreamPresentationVideo = useRef(null);
  const [initialized, setInitialized] = useState(false); // Track initialization
  const [sessionLoading, setSessionLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [slideIndex, setSlideIndex] = useState(1)
  const [videos, setVideos] = useState([])
  const [heygenAppear, setHengenAppear] = useState(false);
  const [loading, setLoading] = useState(false);
  const videoPoster = useRef(null)
  const audioRef = useRef(null);
  const isPlayingRef = useRef(false);
  const [videoIsInProgress, setVideoIsInProgress] = useState(true)

  const changeSlide = (slideId, videoStatus) => {
    if (videoStatus == 'in_progress') {
      setVideoIsInProgress(true)
    } else {
      let SlideVideoIndex: any = store.videosList.filter((i: any) => i.videoId == slideId)
      setVideoIsInProgress(false)
      setSlideIndex(Number(SlideVideoIndex[0].slideNumber))
    }
  }

  async function startPresentation() {
    let token = await getAccessTokenHeygen()

    avatar.current = new StreamingAvatar({ token: token });

    avatar.current.on(StreamingEvents.AVATAR_START_TALKING, (e) => {
      console.log("Avatar started talking", e);
    });
    avatar.current.on(StreamingEvents.AVATAR_STOP_TALKING, (e) => {
      console.log("Avatar stopped talking", e);
    });
    avatar.current.on(StreamingEvents.STREAM_DISCONNECTED, () => {
      console.log("Stream disconnected");
      setHengenAppear(false)
      setIsPlaying(true)
      const videoElement = mediaStreamPresentationVideo.current;
      if (videoElement) {
        videoElement.src = videos[videos.length - 1]?.videoUrl;
        if (isPlaying) {
          videoElement.play()
          toggleBackgroundMusic()
        }
      }
      videoElement.addEventListener("ended", handleVideoEnd);
    });
    avatar.current?.on(StreamingEvents.STREAM_READY, (event) => {
      console.log(">>>>> Stream ready:", event.detail);

      //     I’m here to provide tailored insights and actionable recommendations to help you succeed.
      handleSpeak(`
          Thank you for engaging with the presentation. To start the Q and A, I’d like to ask: Was there a particular topic or insight that stood out to you? Perhaps something you feel AI could help address or enhance within your organization? I'd love to explore how we can tailor these solutions further to meet your goals.
        `)

      setStream(event.detail);
    });
    avatar.current?.on(StreamingEvents.USER_START, (event) => {
      console.log(">>>>> User started talking:", event);
    });
    avatar.current?.on(StreamingEvents.USER_STOP, (event) => {
      console.log(">>>>> User stopped talking:", event);
    });

    await avatar.current.createStartAvatar({
      quality: AvatarQuality.High,
      avatarName: 'Dexter_Lawyer_Sitting_public',
      knowledgeId: '7b23ad64d5304de0a2583819cedc7c1a',
      knowledgeBase: store?.knowledgeBasePrompt || "", // your customized prompt content
      voice: {
        rate: 1.2, // 0.5 ~ 1.5
        emotion: 'exited',
      },
    });
    // switch to voice chat. in this mode, we will record your voice and keep chatting with avatar in real time.
    setSessionLoading(true)
    await avatar.current.startVoiceChat({
      useSilencePrompt: true, // the default is false. true means you will receive silence prompts.
    });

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

  const initiateHeygenHandleSpeakHandler = async () => {
    if (!sessionLoading && stream && initialized) {
      setTimeout(() => {

      }, 5000)

    }
  }

  useEffect(() => {
    initiateHeygenHandleSpeakHandler()
  }, [sessionLoading])

  const handleVideoEnd = () => {
    if (videos.length > 0) {
      let inProgressVideo = videos?.filter((i: any) => i.slideNumber == (slideIndex + 1))
      console.log('inprogress videos....', inProgressVideo)
      if (inProgressVideo.length > 0 && inProgressVideo[0].videoStatus == 'in_progress') {
        setVideoIsInProgress(true)
      } else {
        if (slideIndex < videos.length) {
          setSlideIndex(Number(slideIndex) + 1);
        } else if (slideIndex == videos.length) {
          setIsPlaying(false); // Stop playback when all videos are played
          setSlideIndex(1)
        }
      }
    }
  };

  useEffect(() => {
    if (videos.length > 0) {
      const videoElement = mediaStreamPresentationVideo.current;
      if (slideIndex != videos.length) {
        if (videoElement) {
          videoElement.src = videos[slideIndex - 1]?.videoUrl;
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

  const intervalRef = useRef(null);

  useEffect(() => {
    // agar presentation tayyār ho chukī ho to sab interval band karke nikal jao
    if (store.isPresentationReady) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;            // aage kuchh nahīñ chalāyā jāegā
    }

    // agar presentationId nahīñ milā to kuchh nahīñ karūñgī
    if (!presentationId) return;

    // pehle se koi interval chal rahā hai to use band kar do
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // status ke mutābiq naya interval lagāo
    if (store.presentationStatus !== 'COMPLETE') {
      // ❶ status poll
      intervalRef.current = setInterval(
        () => GetPresentationStatus(presentationId),
        5000
      );
    } else {
      // ❷ data download jab complete ho chukā
      intervalRef.current = setInterval(() => {
        GetPresentation(presentationId);
        GetPresentationVideoSlides(presentationId);
      }, 11000);
    }

    // cleanup jab component unmount ho ya dependencies badleñ
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      toggleBackgroundMusic(false);
    };
  }, [presentationId, store.presentationStatus, store.isPresentationReady]); // <-- ab naya dependency

  useEffect(() => {
    if (store.videosList.length > 0 && videos.length == 0) {
      videoPoster.current = store?.videosList[0]?.thumbnail
      setVideos([...store.videosList])


    }
  }, [store])

  // This is working perfect ...............................................................
  const toggleBackgroundMusic = (isPlay = false) => {
    // If we haven’t created the Audio object yet, do it now
    if (!audioRef.current) {
      audioRef.current = new Audio(Music);
      audioRef.current.loop = true; // Loop if desired
      audioRef.current.volume = 0.06
    }

    // Check the current playing state
    if (isPlay) {
      // If not playing, try to play the audio
      audioRef.current.play()
        .then(() => {
          isPlayingRef.current = true;
        })
        .catch((error) => {
          console.error('Error trying to play music:', error);
          // Some browsers require user interaction (like a button click) to allow audio playback
        });
    } else {
      // If already playing, pause the audio
      audioRef.current.pause();
      isPlayingRef.current = false;
    }
  };
  useEffect(() => {
    toggleBackgroundMusic(isPlaying)
  }, [isPlaying])

  useEffect(() => {
    const fetchData = async () => {
      setLoading(false);
      try {
        await GetPresentationStatus(presentationId)
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(true);
      }
    };
    fetchData();
  }, [])

  useEffect(() => {
    if (videos.length > 0) {
      setVideoIsInProgress(false)
    }
  }, [videos])

  return (
    <>
      <SkeletonLoading loaded={loading} loader={<PresentationScreenSkeleton />}>
        <div className="mt-3" >
          <Heading label="Interactive Presentations" variant="heading1" customClasses="mb-3" />
          <br />
          <Row >
            <Col md={12} lg={12} xl={12} className={Styles.leftSide}>
              <div>
                <div className={Styles.learningCreate}>
                  <Row>
                    <Col md={12}>

                      <VideoStreamingComponent
                        mediaStreamAvatar={mediaStreamAvatar}
                        stream={stream}
                        initialized={initialized}
                        stop={stop}
                        startPresentation={startPresentation}
                        slideIndex={slideIndex}
                        videos={store.videosList}
                        mediaStreamPresentationVideo={mediaStreamPresentationVideo}
                        isPlaying={isPlaying}
                        setIsPlaying={setIsPlaying}
                        heygenAppear={heygenAppear}
                        setHengenAppear={setHengenAppear}
                        isPresentationReady={store.isPresentationReady}
                        videoPoster={videoPoster.current}
                        presentationInitialStatus={store.presentationStatus}
                        videoIsInProgress={videoIsInProgress}
                      />
                      {store.presentationStatus == 'COMPLETE' && store?.videosList?.length > 0 ? (
                        <TabsComponent
                          changeSlide={changeSlide}
                          slideIndex={slideIndex}
                          videoSlides={store?.videosList || []}
                        />
                      ) : <></>}
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </SkeletonLoading>
    </>
  );
};

export default RobiPresentation;
