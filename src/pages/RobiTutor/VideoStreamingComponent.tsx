import React, { useState } from "react";
import Styles from "./styles.module.scss";
import { RiFullscreenLine } from "react-icons/ri";
import { AiOutlineFullscreenExit } from "react-icons/ai";
import Button from 'src/components/common/Button'

interface VideoStreamingProps {
  mediaStream: React.MutableRefObject<HTMLVideoElement | null>;
  stream: MediaStream | null;
  initialized: boolean;
  stop: (isError?: boolean) => Promise<void> | void;
  startPresentation: (firstTranscript: string, knowledgebase: string) => Promise<void> | void;
  presentationData: any;
  sessionLoading: boolean;
  loading: boolean;
  isListening: boolean;
  startListening: () => void;
  stopListening: () => void;
}

const VideoStreamingComponent = ({
  mediaStream,
  stream,
  initialized,
  stop: _stop,
  startPresentation: _startPresentation,
  presentationData,
  sessionLoading,
  loading: _loading,
  isListening,
  startListening,
  stopListening,
}: VideoStreamingProps) => {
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
              {stream && mediaStream?.current && initialized ? (
                <div style={{ display: "flex", gap: "12px" }}>
                  <Button
                   label={isListening ? "Listening — Click to Mute" : "Turn On Mic to Speak"}
                    onClick={() => {
                      if (isListening) {
                        stopListening();
                      } else {
                        startListening();
                      }
                    }}
                    disable={sessionLoading}
                    isLoading={sessionLoading}
                  />
                </div>
              ) : null}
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
