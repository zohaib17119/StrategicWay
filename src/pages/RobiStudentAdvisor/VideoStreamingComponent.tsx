import { useState } from "react";
import Styles from "./styles.module.scss";
import { RiFullscreenLine } from "react-icons/ri";
import { AiOutlineFullscreenExit } from "react-icons/ai";
import { FiDownload, FiLock } from "react-icons/fi";
import { useAppSelector } from "src/store";
import {checkpermissionFunction} from "src/utils/checkpermissionFunction";
import IconButton from "src/components/common/IconButton";
import { useAuth } from "src/hooks/useAuth";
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
  const { permission, user, ThemeSettings} = useAuth();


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
              poster={ThemeSettings?.presentation_ai?.avatar_image_url ?? presentationData?.videoPoster}
              ref={mediaStream}
              autoPlay
              playsInline
              className={isFullScreen ? Styles.fullScreen : ""}
              style={{
                width: "100%",
                objectFit: "cover",
                left: '0',
                top: '0',
              }}
            >
              <track kind="captions" />
            </video>
            <div className={Styles.BtnWrap}>
              {stream && mediaStream?.current ? (
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <Button
                    label="Stop Conversation"
                    onClick={() => {
                      stop(false)
                    }}
                  />
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <Button
                      label="Get Support"
                      isLoading={loading}
                      style={{width:"250px"}}
                      onClick={() => {
                        startPresentation()
                      }}
                    />
                  </div>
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
          </div>
        </div>
      </div>
    </>
  );
};

export default VideoStreamingComponent;
