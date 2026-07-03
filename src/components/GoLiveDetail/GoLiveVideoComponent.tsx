import { Form } from "react-bootstrap";
import Styles from "./Styles.module.scss";
import { useEffect, useState } from "react";
import { use100Ms } from "src/hooks/use100Ms";
import { HMSPeer } from "@100mslive/react-sdk";
import { CiCamera } from "react-icons/ci";
import { IoMicOutline } from "react-icons/io5";
import Dragger from "./Dragger";
import { MdVideocam, MdVideocamOff } from "react-icons/md";
import { MdOutlineScreenShare, MdOutlineStopScreenShare } from "react-icons/md";
import { IoMdMic, IoMdMicOff } from "react-icons/io";
import cameraPermissionManager from "src/utils/cameraPermissionManager";

const VideoComponent = ({ peer }: { peer: HMSPeer }) => {
    if (peer.roleName != 'host') return
    let {
      peers,
      videoRef,
      toggleLocalVideo,
      toggleLocalAudio,
      isRemoteVideoEnabled,
      isRemoteAudioEnabled,
      screenSharing,
      setScreenShareEnabled,
      amIScreenSharing,
      isConnected,
      isLocalAudioEnabled,
      LocalPeer,
      isLocalVideoEnabled,
      updateVideoDevice,
      updateAudioDevice,
      isRecordingOn,
      toggleRecording,
    } = use100Ms(peer)
    const handleScreenShareToggle = () => {
      setScreenShareEnabled(!amIScreenSharing);
    };
    const [showCameraDropdown, setShowCameraDropdown] = useState(false);
    const [showMicrophoneDropdown, setShowMicrophoneDropdown] = useState(false);
    const [isNextIconActive, setIsNextIconActive] = useState(false);
  
    const handleNextIconClick = () => {
      // Toggle the state when the next icon is clicked
      setIsNextIconActive(!isNextIconActive);
    };
  
    const handleCameraIconClick = () => {
      setShowCameraDropdown(!showCameraDropdown);
    };
  
    const handleMicrophoneIconClick = () => {
      setShowMicrophoneDropdown(!showMicrophoneDropdown);
    };
    Dragger("check");
  
    const [videoDevices, setVideoDevices] = useState([])
    const [audioDevices, setAudioDevices] = useState([])
    const setDevicesHandler = async () => {
      const mediaDevices = await navigator.mediaDevices.enumerateDevices()
      const aDevices = mediaDevices.filter(
        (device) => device.kind === 'audioinput'
      );
      const vDevices = mediaDevices.filter(
        (device) => device.kind === 'videoinput'
      );
      setAudioDevices(aDevices)
      setVideoDevices(vDevices)
    }
    useEffect(() => {
      // Remove automatic device enumeration on mount
      // Devices will be enumerated only when user actually needs them
      if (!isRecordingOn) {
        toggleRecording()
      }
    }, [])
  
    return isConnected ?
      <div className={Styles.LiveVideo}>
        <div className={`${Styles.LiveRedIcon} ${Styles.blinking}`}>
          Live
        </div>
        {screenSharing.videoRef ? (
          <>
            <div>
              <video
                playsInline
                className={Styles.AdjustTheLiveVideoSize}
                autoPlay
                width={'100%'}
                height={'100%'}
                style={{ backgroundColor: 'black', borderRadius: '10px' }}
                ref={screenSharing.videoRef}
              >
              </video>
  
              <div className={Styles.CameraScreen}>
                <video
                  playsInline
                  className={Styles.AdjustTheLiveVideoSize}
                  autoPlay
                  width={'100%'}
                  height={'100%'}
                  style={{ backgroundColor: 'black', borderRadius: '5px' }}
                  ref={videoRef}
                >
                </video>
              </div>
            </div>
          </>
        ) : (LocalPeer?.roleName == 'host' ? isLocalVideoEnabled : isRemoteVideoEnabled) ?
          <div className={Styles.MainUserScreen}>
            <video
              playsInline
              className={Styles.AdjustTheLiveVideoSize}
              autoPlay
              width={'100%'}
              height={'100%'}
              style={{ backgroundColor: 'black', borderRadius: '5px' }}
              ref={videoRef}
            >
            </video>
          </div>
          : (<div className={Styles.AdjustTheLiveVideoSize}></div>)}
        {LocalPeer.roleName == 'host' ? (
          <div className={Styles.BottomBar} id="check">
            <div className={`${Styles.BarBtn} ${isNextIconActive && Styles.active}`}
              onClick={() => { handleNextIconClick(); toggleLocalAudio(); }}>
              {(LocalPeer.roleName === 'host' ? isLocalAudioEnabled : isRemoteAudioEnabled) ? <IoMdMic /> : <IoMdMicOff />}
            </div>
            <div className={`${Styles.BarBtn} ${isNextIconActive && Styles.active}`}
              onClick={() => { handleNextIconClick(); toggleLocalVideo(); }}>
              {(LocalPeer.roleName === 'host' ? isLocalVideoEnabled : isRemoteVideoEnabled) ? <MdVideocam /> : <MdVideocamOff />}
            </div>
            <div className={`${Styles.BarBtn} ${Styles.ScreenShareIcon}  ${isNextIconActive && Styles.active}`}
              onClick={() => { handleNextIconClick(); handleScreenShareToggle(); }}>
              {amIScreenSharing ? <MdOutlineScreenShare /> : <MdOutlineStopScreenShare />}
            </div>
  
            <div className={`${Styles.InlineIconAndSelecter} ${Styles.CameraSelect}`}>
              <div className={Styles.IconStyling} onClick={handleCameraIconClick}>
                <CiCamera />
              </div>
              {showCameraDropdown && (
                <div className={Styles.dropdown}>
                  <Form.Select aria-label="Camera Source" className={`${Styles.customInputRight} ${Styles.widerDropdown}`} onChange={(e) => updateVideoDevice(e.target.value)}>
                    <option>Select Camera Source</option>
                    {videoDevices.map((vDevices: any) => (
                      <option key={vDevices.deviceId} value={vDevices.deviceId}>{vDevices.label}</option>
                    ))}
                  </Form.Select>
                </div>
              )}
            </div>
  
            <div className={`${Styles.InlineIconAndSelecter} ${Styles.MicrophoneSelect}`}>
              <div className={Styles.IconStyling} onClick={handleMicrophoneIconClick}>
                <IoMicOutline />
              </div>
              {showCameraDropdown && (
                <div className={Styles.dropdown}>
                  <Form.Select aria-label="Microphone Source" className={`${Styles.customInputRight} ${Styles.widerDropdown}`} onChange={(e) => updateAudioDevice(e.target.value)}>
                    <option>Select Microphone Source</option>
                    {audioDevices.map((aDevices: any) => (
                      <option key={aDevices.deviceId} value={aDevices.deviceId}>{aDevices.label}</option>
                    ))}
                  </Form.Select>
                </div>
              )}
            </div>
          </div>
  
        ) : <div className={Styles.BottomBar} id="check">
        </div>}
      </div> : <h1>loading video...</h1>
  }


  export default VideoComponent