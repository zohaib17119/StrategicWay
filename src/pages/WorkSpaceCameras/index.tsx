import { useState, useEffect, useRef, useMemo } from "react";
import WorkspaceHeader from "src/components/WorkspaceHeader";
import WorkspacePeerVideo from "src/components/WorkspacePeerVideo";
import { use100Ms } from "src/hooks/use100Ms";
import Styles from "./styles.module.scss";
import WorkspaceShareScreenVideo from "src/components/WorkspaceShareScreenVideo";
import Button from 'src/components/common/Button'
import WorkspaceStartRecordModal from "src/components/Workspace/Record/Modal";
import { BsMic, BsMicMute, BsCameraVideo, BsCameraVideoOff, BsRecordCircle, BsFullscreenExit } from "react-icons/bs";
import { CgScreen } from "react-icons/cg";
import { MdOutlineStopScreenShare } from "react-icons/md";
import { IoMdArrowBack } from "react-icons/io";
import { useNavigate, useSearchParams } from "react-router-dom";
import { RootState, useAppSelector } from "src/store";
import TooltipCustom from 'src/components/common/TooltipCustom';
import './WorkpacesUpload.css'
import CommonModal from "src/components/Modals/CommonModal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import { AiOutlineClose } from "react-icons/ai";
import { toast } from "react-toastify";
import cameraPermissionManager from "src/utils/cameraPermissionManager";
import { HMSPeer } from "@100mslive/react-sdk";
import { WorkspaceVirtualBackgroundProvider, WorkspaceWebcamBackgroundChevronDesktop, WorkspaceWebcamBackgroundChevronMobile, } from "src/components/WorkspaceWebcamBackground";

const WorkspaceCameras = () => {
  const { LocalPeer } = use100Ms();
  const {
    peers,
    presenters,
    toggleLocalVideo,
    toggleLocalAudio,
    amIScreenSharing,
    isLocalVideoEnabled,
    screenSharing,
    isLocalAudioEnabled,
    setScreenShareEnabled,
    toggleRecording,
    isRecordingOn,
  } = use100Ms(LocalPeer);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const workspaceId = params.get("id");

  const workspacePeerHeader = useRef(null);
  const [showStartRecordModal, setShowStartRecordModal] = useState(false);
  const [PageHeaderHeight, setPageHeaderHeight] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [peerWithAuxTracksLeft, setPeerWithAuxTracksLeft] = useState(false);
  const [showFullScreenModal, setShowFullScreenModal] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const [showScreenShareWarning, setShowScreenShareWarning] = useState(false);
  const screenShareWarningTimeoutRef = useRef(null);
  const [activeFullScreenPeerId, setActiveFullScreenPeerId] = useState<string | null>(null);

  const screenSharingRef = useAppSelector((state: RootState) => state.Workspace.screenSharingRef);

  // Check camera permissions without requesting
  const checkCameraPermission = async () => {
    const hasPermission = await cameraPermissionManager.checkCameraPermission();
    setHasCameraPermission(hasPermission);
    return hasPermission;
  };

  // Request camera permission only when actually needed
  const requestCameraPermission = async () => {
    const hasPermission = await cameraPermissionManager.requestCameraPermission();
    setHasCameraPermission(hasPermission);
    return hasPermission;
  };

  // Handle screen share with camera permission check
  const handleScreenShare = async () => {
    // First check current permission status without requesting
    let hasPermission = await checkCameraPermission();

    // If permission is not granted and user is trying to start screen share
    if (!hasPermission && !amIScreenSharing) {
      // Request permission only when user actually wants to screen share
      hasPermission = await requestCameraPermission();

      if (!hasPermission) {
        setShowScreenShareWarning(true);

        // Clear any existing timeout
        if (screenShareWarningTimeoutRef.current) {
          clearTimeout(screenShareWarningTimeoutRef.current);
        }

        // Hide warning after 5 seconds
        screenShareWarningTimeoutRef.current = setTimeout(() => {
          setShowScreenShareWarning(false);
        }, 5000);

        return;
      }
    }

    // If permission is granted or stopping screen share
    setScreenShareEnabled(amIScreenSharing ? false : true);
  };

  const startRecording = () => {
    if (!isRecordingOn) setShowStartRecordModal(true);
    else toggleRecording();
  };

  const setPageHeight = () => {
    const appTheme = JSON.parse(localStorage.getItem("appTheme"));
    const mainHeaderHeight = appTheme?.headerHeight || 120;
    setPageHeaderHeight(
      workspacePeerHeader?.current?.offsetHeight + mainHeaderHeight + (amIScreenSharing ? 0 : 20)
    );
  }

  useEffect(() => {
    setPageHeight()
  }, [peers]);

  useEffect(() => {
    // Only check permission status without requesting
    checkCameraPermission();

    return () => {
      if (screenShareWarningTimeoutRef.current) {
        clearTimeout(screenShareWarningTimeoutRef.current);
      }
    };
  }, []);

  const handleFullScreenToggle = (peerId: string) => {
    const isSamePeerInFullScreen =
      showFullScreenModal && isFullScreen && activeFullScreenPeerId === peerId;

    if (isSamePeerInFullScreen) {
      handleExitFullScreen();
      return;
    }

    setActiveFullScreenPeerId(peerId);
    setIsFullScreen(true);
    setShowFullScreenModal(true);
  };


  // Use SDK's selectPeersScreenSharing (presenters) so only peers actually screen-sharing get a slide; avoids empty slides from auxiliaryTracks noise
  const screenSharingPeers = useMemo((): HMSPeer[] => {
    const fromPresenters: HMSPeer[] = Array.isArray(presenters) ? presenters : [];
    const seen = new Set<string>();
    const list: HMSPeer[] = [];
    if (amIScreenSharing && LocalPeer?.id) {
      list.push(LocalPeer);
      seen.add(LocalPeer.id);
    }
    fromPresenters.forEach((p) => {
      if (p?.id && !seen.has(p.id)) {
        seen.add(p.id);
        list.push(p);
      }
    });
    return list;
  }, [presenters, amIScreenSharing, LocalPeer]);
  const remoteScreenSharingPeers = screenSharingPeers.filter((p) => !p.isLocal);
  const isAnyoneScreenSharing = amIScreenSharing || screenSharingPeers.length > 0;

  useEffect(() => {
    if (!isAnyoneScreenSharing) {
      setShowFullScreenModal(false);
      setIsFullScreen(false);
    }
  }, [isAnyoneScreenSharing]);

  const handleExitFullScreen = () => {
    setIsFullScreen(false);
    setShowFullScreenModal(false);
    setActiveFullScreenPeerId(null);
  };
  const closeFullScreen = () => {
    setIsFullScreen(false);
    setShowFullScreenModal(false);
    setActiveFullScreenPeerId(null);
  }
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleExitFullScreen();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!showFullScreenModal || !activeFullScreenPeerId) return;
    const stillSharing = screenSharingPeers.some(p => p.id === activeFullScreenPeerId);
    if (!stillSharing) {
      handleExitFullScreen();
    }
  }, [screenSharingPeers, showFullScreenModal, activeFullScreenPeerId]);

  return (
    <div>
      {/* Screen Share Warning Banner */}
      {showScreenShareWarning && (
        <div className="camera_permission_warning">
          <div className="warning-content">
            <div className="warning-icon-wrapper">
              <svg className="warning-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="warning-message">
              <h3 className="warning-title">Browser Permission Needed</h3>
              <p className="warning-description">
                Please allow camera access in your browser to enable screen sharing
              </p>
            </div>
          </div>
        </div>
      )}
      <header ref={workspacePeerHeader}>
        <div className="d-flex align-items-center justify-content-start my-2">
          <Button
            label="Back to workspace"
            size="medium"
            variant="outlined"
            icon={<IoMdArrowBack />}
            iconLocation="before"
            onClick={() => navigate(`/workspacesfile/workspacefiles?id=${workspaceId}`)}
          />
        </div>
        <WorkspaceHeader />

        <WorkspaceVirtualBackgroundProvider isLocalVideoEnabled={isLocalVideoEnabled}>
        <div className={`${Styles.peersHeader} d-flex align-items-center `}>
          {/* Desktop view with text labels */}
          <div className={`${Styles.desktopControls} d-flex align-items-center`}>
            {LocalPeer?.roleName !== "listener" ? (
              <Button
                label={isLocalAudioEnabled ? "Turn Off Microphone" : "Unmute Microphone"}
                prefixicon={isLocalAudioEnabled ? <BsMicMute /> : <BsMic color={isLocalAudioEnabled ? "" : 'red'} />}
                variant={isLocalAudioEnabled ? "filled" : "outlined"}
                type="submit"
                style={{
                  height: "37px",
                  border: isLocalAudioEnabled ? "none" : "transparent",
                  color: isLocalAudioEnabled ? "" : "black",
                  backgroundColor: isLocalAudioEnabled ? "" : "#e9ecef",
                }}
                customClasses={`${isLocalAudioEnabled ? "" : "black-border"}`}
                onClick={() => toggleLocalAudio()}
              />
            ) : (
              ""
            )}

         <div className={`${Styles.cameraSplitDesktop} ${isLocalVideoEnabled ? Styles.cameraSplitDesktopActive : ""}`} >
         <Button
              label={!isLocalVideoEnabled ? "Turn on Camera" : "Turn off Camera"}
              prefixicon={!isLocalVideoEnabled ? <BsCameraVideo color={isLocalVideoEnabled ? "" : 'red'} /> : <BsCameraVideoOff />}
              variant={isLocalVideoEnabled ? "filled" : "outlined"}
              type="submit"
              style={{
                margin: 0,
                height: "37px",
                border: isLocalVideoEnabled ? "none" : "transparent",
                color: isLocalVideoEnabled ? "" : "black",
                backgroundColor: isLocalVideoEnabled ? "" : "#e9ecef",
              }}
              customClasses={`${Styles.postBtn}`}
              onClick={() => toggleLocalVideo()}
            />
            <WorkspaceWebcamBackgroundChevronDesktop isLocalVideoEnabled={isLocalVideoEnabled} />
          </div>

            {LocalPeer?.roleName === "host" || LocalPeer?.roleName === "cohost" || LocalPeer?.roleName === "speaker" || LocalPeer?.roleName === "contributor" ? (
              <>
                <Button
                  label={amIScreenSharing ? "Stop Sharing Screen" : "Share Screen"}
                  prefixicon={amIScreenSharing ? <MdOutlineStopScreenShare /> : <CgScreen color={amIScreenSharing ? "" : 'red'} />}
                  variant={amIScreenSharing ? "filled" : "outlined"}
                  type="submit"
                  style={{
                    height: "37px",
                    border: amIScreenSharing ? "none" : "transparent",
                    color: amIScreenSharing ? "" : "black",
                    backgroundColor: amIScreenSharing ? "#f5a41d" : "#e9ecef",
                  }}
                  onClick={handleScreenShare}
                />
              </>
            ) : (
              ""
            )}

            {LocalPeer?.roleName === "host" || LocalPeer?.roleName === "cohost" ? (
              <Button
                label={isRecordingOn ? "Stop Recording" : "Record"}
                prefixicon={<BsRecordCircle color={isRecordingOn ? "" : 'red'} />}
                variant={isRecordingOn ? "filled" : "outlined"}
                color={isRecordingOn ? "secondary" : "primary"}
                type="submit"
                style={{
                  height: "37px",
                  border: isRecordingOn ? "none" : "transparent",
                  color: isRecordingOn ? "" : "black",
                  backgroundColor: isRecordingOn ? "" : "#e9ecef",
                }}
                customClasses={`${Styles.postBtn}`}
                onClick={() => startRecording()}
              />
            ) : (
              ""
            )}
          </div>

          {/* Mobile view with icon-only buttons and tooltips */}
          <div className={`${Styles.mobileControls} d-flex align-items-center justify-content-center`}>
            {LocalPeer?.roleName !== "listener" && (
              <TooltipCustom
                content={isLocalAudioEnabled ? "Turn Off Microphone" : "Unmute Microphone"}
                icon={
                  <button
                    className={`${Styles.mobileControlBtn} ${isLocalAudioEnabled ? Styles.active : Styles.inactive}`}
                    onClick={() => toggleLocalAudio()}
                  >
                    {isLocalAudioEnabled ? <BsMicMute size={20} /> : <BsMic size={20} />}
                  </button>
                }
                key="mic-tooltip"
              />
            )}

          <div className={Styles.mobileCameraGroup}>
            <TooltipCustom
              content={!isLocalVideoEnabled ? "Turn on Camera" : "Turn off Camera"}
              icon={
                <button
                  className={`${Styles.mobileControlBtn} ${isLocalVideoEnabled ? Styles.active : Styles.inactive}`}
                  onClick={() => toggleLocalVideo()}
                >
                  {!isLocalVideoEnabled ? <BsCameraVideo size={20} /> : <BsCameraVideoOff size={20} />}
                </button>
              }
              key="camera-tooltip"
            />
          <WorkspaceWebcamBackgroundChevronMobile
              controlBtnClassName={Styles.mobileControlBtn}
              activeClassName={Styles.active}
              inactiveClassName={Styles.inactive}
              isLocalVideoEnabled={isLocalVideoEnabled}
            />
          </div>

            {(LocalPeer?.roleName === "host" || LocalPeer?.roleName === "cohost" || LocalPeer?.roleName === "speaker" || LocalPeer?.roleName === "contributor") && (
              <>
                <TooltipCustom
                  content={amIScreenSharing ? "Stop Sharing Screen" : "Share Screen"}
                  icon={
                    <button
                      className={`${Styles.mobileControlBtn} ${amIScreenSharing ? Styles.active : Styles.inactive}`}
                      onClick={handleScreenShare}
                    >
                      {amIScreenSharing ? <MdOutlineStopScreenShare size={20} /> : <CgScreen size={20} />}
                    </button>
                  }
                  key="screen-share-tooltip"
                />
              </>
            )}
            {(LocalPeer?.roleName === "host" || LocalPeer?.roleName === "cohost") && (
              <TooltipCustom
                content={isRecordingOn ? "Stop Recording" : "Record"}
                icon={
                  <button
                    className={`${Styles.mobileControlBtn} ${isRecordingOn ? Styles.active : Styles.inactive}`}
                    onClick={() => startRecording()}
                  >
                    <BsRecordCircle size={20} />
                  </button>
                }
                key="record-tooltip"
              />
            )}
          </div>
        </div>
        </WorkspaceVirtualBackgroundProvider>
      </header>
      <WorkspaceStartRecordModal
        show={showStartRecordModal}
        setShow={setShowStartRecordModal}
        handleClick={() => toggleRecording()}
      />

      <div className={`${Styles.peersContainer} overflow-y-auto`}>
        <div className="container mt-4">
          <div className={`row `}>
            {isAnyoneScreenSharing && screenSharingPeers.length > 1 ? (
              <Swiper
                modules={[Navigation, Pagination, Scrollbar, A11y]}
                spaceBetween={50}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                scrollbar={{ draggable: true }}
              >
                {/* ✅ Local slide ONLY if local is actually sharing */}
                {amIScreenSharing && screenSharing?.videoRef && (
                  <SwiperSlide>
                    <div className="col-md-12 py-1">
                      <div className={`${Styles.meet}`}>
                        <WorkspaceShareScreenVideo
                          bottomPeer={true}
                          displayText={false}
                          width="100%"
                          key={LocalPeer?.id}
                          peer={LocalPeer}
                          amIScreenSharing={amIScreenSharing}
                          handleFullScreenToggle={() => handleFullScreenToggle(LocalPeer?.id)}
                        />
                        <span className={Styles.fullScreenExit} onClick={handleExitFullScreen}>
                          <BsFullscreenExit />
                        </span>
                      </div>
                    </div>
                  </SwiperSlide>
                )}

                {/* ✅ Only remote sharers here to avoid blank/duplicate slides */}
                {remoteScreenSharingPeers.map((peer) => {
                  return (
                    <SwiperSlide key={peer?.id}>
                      <div className={`${Styles.useMeet} col-md-12 py-1`}>
                        <WorkspaceShareScreenVideo
                          bottomPeer={true}
                          displayText={false}
                          width="100%"
                          key={peer?.id}
                          peer={peer}
                          amIScreenSharing={amIScreenSharing}
                          handleFullScreenToggle={() => handleFullScreenToggle(peer?.id)}
                        />
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            ) : (
              <>
                {screenSharing?.videoRef && amIScreenSharing ? (
                  <div className="col-md-12 py-1">
                    <div className={`${Styles.meet}`}>
                      <WorkspaceShareScreenVideo
                        bottomPeer={true}
                        displayText={false}
                        width="100%"
                        key={LocalPeer?.id}
                        peer={LocalPeer}
                        amIScreenSharing={amIScreenSharing}
                        handleFullScreenToggle={() => handleFullScreenToggle(LocalPeer?.id)}
                      />
                      <span className={Styles.fullScreenExit} onClick={handleExitFullScreen}>
                        <BsFullscreenExit />
                      </span>
                    </div>
                  </div>
                ) : null}

                {screenSharingPeers.map((peer) => {
                  if (peer?.isLocal) return null;
                  return (
                    <div className={`${Styles.useMeet} col-md-12 py-1`} key={peer?.id}>
                      <WorkspaceShareScreenVideo
                        bottomPeer={true}
                        displayText={false}
                        width="100%"
                        key={peer?.id}
                        peer={peer}
                        amIScreenSharing={amIScreenSharing}
                        handleFullScreenToggle={() => handleFullScreenToggle(peer?.id)}
                      />
                    </div>
                  );
                })}
              </>
            )}

            {isLocalVideoEnabled ? (
              <div className="col-md-4 py-1">
                <div className={`${Styles.meetUserBox}`}>
                  <WorkspacePeerVideo key={LocalPeer?.id} peer={LocalPeer} />
                  <div className={`${Styles.meetUserBoxFooter}`}>
                    <span>{LocalPeer?.name}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="col-md-4 py-1">
                <div className={`${Styles.meetUserBox}`}>
                  <WorkspacePeerVideo key={LocalPeer?.id} peer={LocalPeer} />
                  <div className={`${Styles.meetUserBoxFooter}`}>
                    <span>{LocalPeer?.name}</span>
                  </div>
                </div>
              </div>
            )}

            {peers?.map((peer: HMSPeer) => {
              if (peer?.isLocal) return null;
              return (
                <div className="col-md-4 py-1" key={peer?.id}>
                  <div className={`${Styles.meetUserBox}`}>
                    <WorkspacePeerVideo peer={peer} />
                    <div className={`${Styles.meetUserBoxFooter}`}>
                      <span>{peer?.name}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {(screenSharingRef || amIScreenSharing) && showFullScreenModal ? (
        <CommonModal
          fullScreen={true}
          size="fullscreen"
          show={showFullScreenModal}
          setShow={setShowFullScreenModal}
          Component={
            <div className="modal-fullscreen-container row">
              <div className="col-md-12 py-1">
                {isAnyoneScreenSharing && screenSharingPeers.length > 1 ? (
                  <Swiper
                    modules={[Navigation, Pagination, Scrollbar, A11y]}
                    spaceBetween={50}
                    slidesPerView={1}
                    navigation
                    pagination={{ clickable: true }}
                    scrollbar={{ draggable: true }}
                  >
                    {/* ✅ Local slide ONLY if local is actually sharing */}
                    {amIScreenSharing && screenSharing?.videoRef && (
                      <SwiperSlide>
                        <div className="col-md-12 py-1">
                          <div className={`${Styles.meet}`}>
                            <WorkspaceShareScreenVideo
                              bottomPeer={true}
                              displayText={false}
                              width="100%"
                              key={LocalPeer?.id}
                              peer={LocalPeer}
                              amIScreenSharing={amIScreenSharing}
                              isInModal={true}
                              handleFullScreenToggle={() => handleFullScreenToggle(LocalPeer?.id)}
                            />
                            <span className={Styles.fullScreenExit} onClick={handleExitFullScreen}>
                              <BsFullscreenExit />
                            </span>
                          </div>
                        </div>
                      </SwiperSlide>
                    )}

                    {/* ✅ Only remote sharers here to avoid blank/duplicate slides */}
                    {remoteScreenSharingPeers.map((peer) => {
                      return (
                        <SwiperSlide key={peer?.id}>
                          <div className={`${Styles.useMeet} col-md-12 py-1`}>
                            <WorkspaceShareScreenVideo
                              bottomPeer={true}
                              displayText={false}
                              width="100%"
                              key={peer?.id}
                              peer={peer}
                              amIScreenSharing={amIScreenSharing}
                              isInModal={true}
                              handleFullScreenToggle={() => handleFullScreenToggle(peer?.id)}
                            />
                          </div>
                        </SwiperSlide>
                      );
                    })}
                  </Swiper>
                ) : (
                  <>
                    {screenSharing?.videoRef && amIScreenSharing ? (
                      <div className="col-md-12 py-1">
                        <div className={`${Styles.meet}`}>
                          <WorkspaceShareScreenVideo
                            bottomPeer={true}
                            displayText={false}
                            width="100%"
                            key={LocalPeer?.id}
                            peer={LocalPeer}
                            amIScreenSharing={amIScreenSharing}
                            isInModal={true}
                            handleFullScreenToggle={() => handleFullScreenToggle(LocalPeer?.id)}
                          />
                          <span className={Styles.fullScreenExit} onClick={handleExitFullScreen}>
                            <BsFullscreenExit />
                          </span>
                        </div>
                      </div>
                    ) : null}

                    {screenSharingPeers.map((peer) => {
                      if (peer?.isLocal) return null;
                      return (
                        <div className={`${Styles.useMeet} col-md-12 py-1`} key={peer?.id}>
                          <WorkspaceShareScreenVideo
                            bottomPeer={true}
                            displayText={false}
                            width="100%"
                            key={peer?.id}
                            peer={peer}
                            amIScreenSharing={amIScreenSharing}
                            isInModal={true}
                            handleFullScreenToggle={() => handleFullScreenToggle(peer?.id)}
                          />
                        </div>
                      );
                    })}
                  </>
                )}
              </div>

              <div className="cross-icon" onClick={closeFullScreen}>
                <AiOutlineClose />
              </div>
            </div>
          }
        />
      ) : null}
    </div>
  );
};

export default WorkspaceCameras;
