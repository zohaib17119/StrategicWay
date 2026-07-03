import { useState } from "react";
import Styles from "./styles.module.scss";
import { RiFullscreenLine } from "react-icons/ri";
import { AiOutlineFullscreenExit } from "react-icons/ai";
import Button from 'src/components/common/Button'

const VideoStreamingComponent = ({
  mediaStream,
  stream,
  stop,
  startPresentation,
  presentationData,
  loading
}) => {
  const [isFullScreen, setIsFullScreen] = useState(false);

  const enterFullScreen = () => {
    setIsFullScreen(true);
  };

  const exitFullScreen = () => {
    setIsFullScreen(false);
  };

  return (
    <>
      <div className={Styles.Video}>
        <div className="w-full">
          <div className={Styles.HeygenAvatar}>
            <video
              poster={presentationData?.videoPoster}
              ref={mediaStream}
              autoPlay
              playsInline
              className={isFullScreen ? Styles.fullScreen : ""}
            >
              <track kind="captions" />
            </video>
            <div className={Styles.BtnWrap}>
              {stream && mediaStream?.current ? (
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <Button
                    label="Stop Consultation"
                    onClick={() => { stop(false) }}
                  />
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <Button
                    label="Start Consultation"
                    isLoading={loading}
                    onClick={() => { startPresentation() }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className={`${Styles.bottomBar} ${isFullScreen ? Styles.fullScreenbottombar : ""}`} >
            {!isFullScreen ? (
              <button onClick={enterFullScreen}>
                Full Screen <RiFullscreenLine />
              </button>
            ) : (
              <button onClick={exitFullScreen}>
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
