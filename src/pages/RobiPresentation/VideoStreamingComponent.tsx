import { useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import { RiFullscreenLine } from "react-icons/ri";
import { AiOutlineFullscreenExit } from "react-icons/ai";
import { FiDownload } from "react-icons/fi";
import Button from 'src/components/common/Button'
let initialScript = false


const VideoStreamingComponent = ({
  mediaStream,
  stream,
  initialized,
  stop,
  startPresentation,
  handleSpeak,
  end,
  slideIndex,
  vapiHasError,
  presentationData,
  setEnd,
  selectedTime
}) => {
  const [isFullScreen, setIsFullScreen] = useState(false);

  const enterFullScreen = () => {

    setIsFullScreen(true);
  };

  const exitFullScreen = () => {
    setIsFullScreen(false);
  };

 
  const downloadVideoPresentation = () => {
    const video = mediaStream2?.current;
    const url = video?.srcObject ? URL?.createObjectURL(video?.srcObject) : null;
    const a = document?.createElement("a");
    a.href = url;
    a.download = `Lesson_.mp4`;
    a.click();
    URL.revokeObjectURL(url); // Cleanup
  };

  const mediaStream2 = useRef(null);
  const progressBarRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [heygenAppear, setHengenAppear] = useState(false);
  const [presentationStartLoading, setPresentationStartLoading] = useState(true)

  const handlePlayPause = () => {
    const video = mediaStream2?.current;
    if (video) {
      if (isPlaying) {
        video.pause();
      } else {
        video.play();

      }
      setIsPlaying(!isPlaying);
    }
  };

  const updateProgressBar = () => {
    const video = mediaStream2?.current;
    if (video && progressBarRef?.current) {
      const progress = (video.currentTime / video.duration) * 100 || 0;
      progressBarRef.current.value = progress;
      setCurrentTime(video?.currentTime);
      setDuration(video?.duration);
    }
  };

  const handleProgressChange = (e) => {
    const video = mediaStream2?.current;
    if (video) {
      const newTime = (e.target.value / 100) * video.duration;
      video.currentTime = newTime;
    }
  };



  useEffect(() => {
    const video = mediaStream2?.current;
    if (video) {
      video.addEventListener("timeupdate", updateProgressBar);
      video.addEventListener("loadedmetadata", () => {
        setDuration(video.duration);
      });
    }
    return () => {
      initialScript = false
      if (video) {
        video.removeEventListener("timeupdate", updateProgressBar);
      }
    };
  }, []);
  useEffect(() => {
    if (parseInt(String(currentTime)) === presentationData?.startQnATime) {
      startPresentation();
    }
    
    if (parseInt(String(currentTime)) === presentationData?.endQnATime) {
      const video = mediaStream2?.current;
      if (video) {
        video.pause();
        setHengenAppear(true);
      }

    }
    if (parseInt(String(currentTime)) === presentationData?.thankyouTime) {

      const video = mediaStream2?.current;
      if (video) {
        video.currentTime = 0
        video.pause();
        setEnd(false)
        setHengenAppear(false)
        setIsPlaying(false);
        initialScript = false
      }
    }
  }, [currentTime]);

  useEffect(() => {
    if (end) {
      const video = mediaStream2?.current;
      if (video) {
        video.currentTime = presentationData?.jumpThankyouTime
        stop(false)
        setHengenAppear(false)
        initialScript = false
        setTimeout(() => {
          video.play();
        }, 3000)
      }
    }
  }, [end])
  
  useEffect(() => {
    const video = mediaStream2?.current;
    if (video && slideIndex > 0) {
      video.pause()
      video.currentTime = presentationData?.slidesTime[slideIndex]
      video.play()
      if (stream && mediaStream?.current && initialized) {
        stop(false)
        setHengenAppear(false)
        initialScript = false
      }
    }
  }, [slideIndex])


  return (
    <>
      <div className={Styles.Video}>
        <div className="w-full">
          <div className={Styles.HeygenAvatar}>
            {vapiHasError ? <p className={Styles.BlinkingText}> Please hold on for a moment while we reconnect</p> : null}
            <video
            poster={presentationData?.heygenAvatarPoster}
              ref={mediaStream}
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
            <div className={Styles.BtnWrap}>
              {stream && mediaStream?.current && initialized && heygenAppear ? (
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <Button
                    label="Stop Presentation"
                    onClick={() => {
                      stop(false)
                      setHengenAppear(false)
                      initialScript = false
                      const video = mediaStream2?.current;
                      if (video) {
                        video.currentTime = presentationData?.endQnATime + 2.5;
                        video.play()
                      }
                    }}
                  />
                </div>
              ) : null}
            </div>
          </div>

          <div className={Styles.PresentationAvatar}>
            <video
              poster={presentationData?.videoPoster}
              ref={mediaStream2}
              className={isFullScreen ? Styles.fullScreen : ""}
              style={{
                width: "100%",
                objectFit: "contain",
                visibility: heygenAppear ? "hidden" : "visible",
                opacity: heygenAppear ? 0 : 1,
                transition: 'opacity 2.5s ease',
              }}
              src={presentationData?.videoURL}
              onLoadedMetadata={(e) => {
                if (e.type == "loadedmetadata") {
                  setPresentationStartLoading(false)
                }
                updateProgressBar();
              }}
            >
              <track kind="captions" />
            </video>
            <div className={Styles.BtnWrap}>

              {heygenAppear ? null : (

                <Button
                label={isPlaying ? "Pause" : "Begin Presentation"}
                isLoading={presentationStartLoading}
                  onClick={() => {
                    if (!presentationStartLoading) {
                      handlePlayPause()
                    }
                  }}
                />
              )}
            </div>
          </div>


          <div className={`${Styles.bottomBar} ${isFullScreen ? Styles.fullScreenbottombar : ""}`} >
            {!isFullScreen ? (
              <button onClick={enterFullScreen}>
                Full Screen <RiFullscreenLine />{" "}
              </button>
            ) : (
              <button onClick={exitFullScreen}>
                Exit Full Screen <AiOutlineFullscreenExit />
              </button>
            )}
            {heygenAppear ? null : (
              <button onClick={downloadVideoPresentation}>
                <FiDownload />
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="mt-3" style={{ visibility: 'hidden' }}>

        <input
          style={{ width: '100%' }}
          type="range"
          min="0"
          max="100"
          ref={progressBarRef}
          onChange={handleProgressChange}
        />
      </div>
      <div style={{ visibility: "hidden" }}>
        <span>
          {Math.floor(currentTime)} / {Math.floor(duration)} seconds
        </span>
      </div> 
    </>
  );
};

export default VideoStreamingComponent;
