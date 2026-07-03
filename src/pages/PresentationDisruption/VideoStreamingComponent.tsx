import { useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import { RiFullscreenLine } from "react-icons/ri";
import { AiOutlineFullscreenExit } from "react-icons/ai";
import Button from 'src/components/common/Button'
let initialScript = false


const PresentationStatusDisplayComponent = ({ presentationInitialStatus }) => {
  /* Map internal status codes to user-friendly messages */
  const statusMessages: Record<string, string> = {
    QUEUED:             'Queued for processing …',
    COLLECTING_DATA:    'Collecting market insights …',
    GENERATING_SLIDES:  'Generating slide content …',
    VALIDATING_CONTENT: 'Reviewing content for accuracy …',
    PREPARING_MEDIA:    'Preparing media assets …',
    ADDING_AUDIO:       'Adding narration …',
    FINALIZING:         'Finalizing your presentation …',
    COMPLETE:           ''          // Empty ⇒ nothing shown
  };

  /* Fallback to empty string if status is unknown */

  return (
    <div
      style={{
        color: 'white',
        position: 'absolute',
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      {/* {message} */}
    </div>
  );
};

const PresentationInProgressComponent = ( ) => {
  return (
    <div
      style={{
        color: 'white',
        position: 'absolute',
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      This Video is in progress so please wait for a while.
    </div>
  )
}

const VideoStreamingComponent = ({
  mediaStreamAvatar,
  stream,
  initialized,
  stop,
  startPresentation,
  slideIndex,
  mediaStreamPresentationVideo,
  videos,
  isPlaying,
  setIsPlaying,
  heygenAppear,
  setHengenAppear,
  isPresentationReady,
  videoPoster,
  presentationInitialStatus,
  videoIsInProgress
}) => {
  const [isFullScreen, setIsFullScreen] = useState(false);


  const enterFullScreen = () => {
    setIsFullScreen(true);
  };

  const exitFullScreen = () => {
    setIsFullScreen(false);
  };

  const [presentationStartLoading, setPresentationStartLoading] = useState(true)

  const handlePlayPause = () => {
    try{
      const video = mediaStreamPresentationVideo.current;
      if (video) {
        if (isPlaying) {
          video.pause();
        } else {
          video.play();
  
        }
        setIsPlaying(!isPlaying);
      }
    }catch(e){
      console.log('e in handlerPlayPause...', e)
    }
  };

  useEffect(() => {
    if (slideIndex == videos.length) {
      setHengenAppear(true)
      startPresentation();
      const videoElement = mediaStreamPresentationVideo.current
      if (videoElement) {
        if (isPlaying) {
          setIsPlaying(false)
          videoElement.pause()
        }
      }
    }
  }, [slideIndex]);

  useEffect(() => {
    if (!initialScript && heygenAppear) {
    }
  }, [heygenAppear])
  useEffect(() => {
  }, [videoPoster])
  
  return (
    <>
      <div className={Styles.Video}>

        <div className="w-full" style={{ position: 'relative' }}>
          <div className={Styles.HeygenAvatar}>

            {(heygenAppear && !(stream && mediaStreamAvatar?.current && initialized && heygenAppear)) ? <p className={Styles.BlinkingText}>
              Please hold on for a moment while we connected</p> : null}
            <video
              poster={'https://files2.heygen.ai/avatar/v3/e20ac0c902184ff793e75ae4e139b7dc_45600/preview_target.webp'}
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
          <div className={Styles.PresentationAvatar} style={{ backgroundColor: 'black' }}>
            {!isPresentationReady && presentationInitialStatus === 'COMPLETE' ? <p className={Styles.BlinkingText}>  Your presentation is still in progress! Some video slides are yet to be processed. </p> : null}
            {presentationInitialStatus != 'COMPLETE' ? <PresentationStatusDisplayComponent presentationInitialStatus={presentationInitialStatus} /> : <></>}
            {presentationInitialStatus == 'COMPLETE' && videoIsInProgress ? <PresentationInProgressComponent /> : <></>}
            <video
              poster={videoIsInProgress ? null : presentationInitialStatus == 'COMPLETE' ? (isPlaying ? null : (slideIndex == 1 ? videoPoster?.length > 0 ? videoPoster : null : videos[slideIndex]?.thumbnail)) : null}
              ref={presentationInitialStatus == 'COMPLETE' ?  mediaStreamPresentationVideo : null}
              className={isFullScreen ? Styles.fullScreen : ""}
              style={{
                width: "100%",
                objectFit: "contain",
                visibility: heygenAppear ? "hidden" : "visible",
                opacity: heygenAppear ? 0 : 1,
                transition: "opacity 2.5s ease",
              }}
              onLoadedMetadata={(e) => {
                if (e.type == "loadedmetadata") {
                  setPresentationStartLoading(false)
                }
              }}
            >
              <track kind="captions" />
            </video>
            <div className={Styles.BtnWrap} style={{ display: heygenAppear ? 'none' : 'flex', zIndex: '12', width: '300px', margin: '0 auto'  }}>
              <Button
                style={{ height: '30px' }}
                label={isPlaying ? "Pause" : "Begin Presentation"}
                isLoading={presentationStartLoading && presentationInitialStatus != 'COMPLETE'}
                onClick={() => {
                  if (!presentationStartLoading && presentationInitialStatus == 'COMPLETE') {
                    handlePlayPause()
                  }
                }}
              />
            </div>
          </div>
          <div className={`${Styles.bottomBar} ${isFullScreen ? Styles.fullScreenbottombar : ""}`} style={{ backgroundColor: 'rgba(0,0,0,0)', zIndex: '0' }}>
            {!isFullScreen ? (
              <button onClick={enterFullScreen} style={{ color: 'black' }}>
                Full Screen <RiFullscreenLine />{" "}
              </button>
            ) : (
              <button onClick={exitFullScreen} style={{ color: 'grey',  }}>
                Exit Full Screen <AiOutlineFullscreenExit />
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default VideoStreamingComponent;
