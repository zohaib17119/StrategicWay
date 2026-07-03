import { useState } from "react";
import Styles from "./styles.module.scss";
import { RiFullscreenLine } from "react-icons/ri";
import { AiOutlineFullscreenExit } from "react-icons/ai";
import { FiLock } from "react-icons/fi";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import IconButton from "src/components/common/IconButton";
import { useAuth } from "src/hooks/useAuth";
import Button from 'src/components/common/Button'
let initialScript = false


const VideoStreamingComponent = ({
  mediaStream,
  stream,
  stop,
  startPresentation,
  vapiHasError,
  presentationData,
  loading
}) => {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const { permission, user } = useAuth();
  const checkGetSupportPermissionByRole = checkpermissionFunction(permission, "robiCustomerSupport", user?.role_code)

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
            {vapiHasError ? <p className={Styles.BlinkingText}> Please hold on for a moment while we reconnect</p> : null}
            <video
              poster={presentationData?.videoPoster}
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
                      initialScript = false
                    }}
                  />
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {checkGetSupportPermissionByRole == "show" ? (
                    <Button
                      label="Get Support"
                      isLoading={loading}
                      style={{ width: "250px" }}
                      onClick={() => {
                        startPresentation()
                      }}
                    />
                  ) : (checkGetSupportPermissionByRole == "lock" ? (
                    <Button
                      variant="filled"
                      label="Get Support"
                      size="large"
                      style={{ width: "250px" }}
                      color="outlined"
                      icon={
                        <IconButton
                          icon={<FiLock className="c-gray mb-2" />}
                          content="Upgrade to get access"
                          customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                          tooltipPlacement="top"
                        />
                      }
                      disable={true}
                      customClasses="bg-white"
                    />
                  ) : null)}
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
