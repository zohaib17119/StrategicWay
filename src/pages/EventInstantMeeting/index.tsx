import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { HMSPrebuilt } from "@100mslive/roomkit-react";
import { selectRecordingState, selectLocalPeer, selectIsLocalScreenShared } from "@100mslive/react-sdk";
import { toast } from "react-toastify";
import { useAuth } from "src/hooks/useAuth";
import { useEventSchedule } from "src/hooks/form/useEventSchedule";
import { useAppSelector } from "src/store";
import MeetingModal from "src/components/Modals/MeetingModal";
import InstantMeeting from "src/components/Modals/InstantMeeting";
import '../SalesScheduleMeeting/InterviewSpace.css';
import JoinMeetingPassword from "src/components/JoinMeetingPassword";
import  './style.css'
import Loader from "src/components/Loader";
import cameraPermissionManager from "src/utils/cameraPermissionManager";

const EventInstantMeeting: React.FC = () => {
  const { store: { status, eventInfo, meetingEventToken }, joinMeetingAsUser, joinMeetingAsGuest, endMeeting, endMeetingAsGuest } = useEventSchedule(null);
    const { permission, user, loginStatus } = useAuth();
  const fetchingUser = loginStatus // useAppSelector((state) => state.auth.status);

  const params = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [isEndedMeetingPopupVisible, setEndedMeetingPopupVisible] = useState(false);
  const [isInstantMeetingVisible, setInstantMeetingVisible] = useState(false);
  const [isGuestUserCredentialMatched, setGuestUserCredentialMatched] = useState(false);
  const [endMeetingMessage, setEndMeetingMessage] = useState("")
  const [isBeingRecordingShown, setIsBeingRecordingShown] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isMeetingEnded, setIsMeetingEnded] = useState(false)
  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const [showScreenShareWarning, setShowScreenShareWarning] = useState(false);
  const [hasShownInitialToast, setHasShownInitialToast] = useState(false);
  
  const prebuiltRef = useRef(null);
  const screenShareWarningTimeoutRef = useRef(null);

  // Check camera permissions
  const checkCameraPermission = async () => {
    const hasPermission = await cameraPermissionManager.checkCameraPermission();
    setHasCameraPermission(hasPermission);
    return hasPermission;
  };

  useEffect(() => {
    // Remove automatic camera permission check on mount
    // Camera will be checked only when user actually needs it
  }, []);

  useEffect(() => {
   // Check if the HMSPrebuilt reference is ready
   if (prebuiltRef.current) {
    const { hmsNotifications, hmsStore, hmsActions } = prebuiltRef.current;

      hmsStore?.subscribe(currentRoomState => {
        setIsRecording(currentRoomState?.browser?.running)
        if(currentRoomState?.browser?.running) {
          if(!isBeingRecordingShown) {
            setIsBeingRecordingShown(() => true);
          }
        }else {
          setIsBeingRecordingShown(false)
        }
      }, selectRecordingState);

      // Subscribe to screen share state
      hmsStore?.subscribe(async (isSharing) => {
        if (isSharing) {
          // Recheck permission when screen sharing starts
          const hasPermission = await checkCameraPermission();
          
          if (!hasPermission && hmsActions?.setScreenShareEnabled) {
            // Stop screen share if no camera permission
            try {
              await hmsActions.setScreenShareEnabled(false);
              setShowScreenShareWarning(true);
              
              
              // Clear any existing timeout
              if (screenShareWarningTimeoutRef.current) {
                clearTimeout(screenShareWarningTimeoutRef.current);
              }
              
              // Hide warning after 5 seconds
              screenShareWarningTimeoutRef.current = setTimeout(() => {
                setShowScreenShareWarning(false);
              }, 5000);
            } catch (error) {
              console.error("Error stopping screen share:", error);
            }
          }
        }
      }, selectIsLocalScreenShared);

      // Subscribe to local peer to check camera status
      hmsStore?.subscribe(localPeer => {
        if (localPeer?.videoTrack) {
          setHasCameraPermission(true);
          setShowScreenShareWarning(false);
        } else if (localPeer?.id && !hasShownInitialToast) {
          setHasShownInitialToast(true);
          setTimeout(() => {
            const currentPeer = hmsStore?.getState(selectLocalPeer);
            if (currentPeer && !currentPeer.videoTrack) {
            }
          }, 2000);
        }
      }, selectLocalPeer);

    // Attach the notification listener
    hmsNotifications.onNotification((notification) => {
      const { type, data } = notification;
      switch (type) {
        case 'PEER_LEFT':
          setEndMeetingMessage(notification?.message)
          break;
        case 'REMOVED_FROM_ROOM':
          setEndMeetingMessage(notification?.message)
          break;
        case 'ROOM_ENDED':
          setEndMeetingMessage(notification?.message)
          break;
        default:
          console.log("IM Other notification:", notification);
      }
    });
  }

  // Cleanup the listener when the component unmounts
  return () => {
    if (prebuiltRef.current) {
      prebuiltRef.current.hmsNotifications?.off?.("onNotification");
    }
    if (screenShareWarningTimeoutRef.current) {
      clearTimeout(screenShareWarningTimeoutRef.current);
    }
  };
  }, [prebuiltRef.current, hasShownInitialToast]);

  // Intercept screen share button clicks
  useEffect(() => {
    const interceptScreenShare = async (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if the clicked element is a screen share button
      const isScreenShareButton = 
        target.closest('[data-testid="screen_share_btn"]') ||
        target.closest('[title*="screen" i]') ||
        target.closest('[aria-label*="screen" i]');

      if (isScreenShareButton) {
        // Recheck camera permission in real-time
        const hasPermission = await checkCameraPermission();
        
        if (!hasPermission) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          
          setShowScreenShareWarning(true);
          toast.error("Enable camera permission to share your screen.", {
            autoClose: 5000,
            toastId: 'screen-share-prevent',
          });

          // Clear any existing timeout
          if (screenShareWarningTimeoutRef.current) {
            clearTimeout(screenShareWarningTimeoutRef.current);
          }

          // Hide warning after 5 seconds
          screenShareWarningTimeoutRef.current = setTimeout(() => {
            setShowScreenShareWarning(false);
          }, 5000);
          
          return false;
        }
      }
    };

    document.addEventListener('click', interceptScreenShare, true);
    
    return () => {
      document.removeEventListener('click', interceptScreenShare, true);
    };
  }, []);

  const toggleMeetingEndedPopup = useCallback(() => {
    setEndMeetingMessage("")
    setEndedMeetingPopupVisible(prevState => !prevState);
  }, []);

  const handleLeaveMeeting = () => {
    if (eventInfo?.createdBy === user?._id) {
      setEndMeetingMessage(prev => {
        if(!Boolean(prev)) {
          return "You left the meeting"
        }else {
          return prev
        }
      })
      setEndedMeetingPopupVisible(true);
    } else {
      setEndMeetingMessage(prev => {
        if(!Boolean(prev)) {
          return "You left the meeting"
        }else {
          return prev
        }
      })
      setEndedMeetingPopupVisible(true);
      endMeetingAsGuest();
    }
    setIsMeetingEnded(true)
  };

  const handleDonePress = useCallback((credential: any) => {
    const userCredential = credential;
    if (Number(userCredential?.password) === Number(eventInfo?.data?.meetingPassword)) {
      setGuestUserCredentialMatched(true);
    } else {
      if(!eventInfo?.data?.meetingPassword) {
        toast.error("Meeting is ended");
      }else {
        toast.error("Meeting password is incorrect");
      }
    }
  }, [eventInfo]);

  const renderMeetingView = useCallback(() => {
    const isHost = user !== null && eventInfo?.businessId == user?.businessId && !isMeetingEnded;
    const shouldRenderMeeting = isGuestUserCredentialMatched && meetingEventToken && !isMeetingEnded;
    const Host = user !== null && eventInfo?.createdBy == user?._id;

    if (isHost || Host || shouldRenderMeeting) {
      return (
        <div style={{ height: "100vh" }} className={`${isRecording && !Host ? "GuestRecording" : ""}`}>
          {(isHost || Host) && meetingEventToken && (
            <button onClick={() => setInstantMeetingVisible(true)} className="userinfo_button z-2">
              Meeting Info <span>&#x27A4;</span>
            </button>
          )}
          {isRecording && !Host && (
              <div className={`MeetingBeingrecorded z-2`}>
                 This meeting is being recorded
              </div>
          )}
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
          {
            (meetingEventToken && !isMeetingEnded) ?
              <HMSPrebuilt ref={prebuiltRef} authToken={meetingEventToken} onLeave={() => handleLeaveMeeting()} />
              : null
          }
        </div>
      );
    } else if (!eventInfo && (status != "error" || params.id === "undefined") && !isMeetingEnded) {
      return (
        <Loader />
      )
    }

    return (
      <>
        <JoinMeetingPassword handleDonePress={handleDonePress} />
      </>
    );
  }, [user, meetingEventToken, isGuestUserCredentialMatched , isRecording, status, isMeetingEnded, showScreenShareWarning, eventInfo, handleDonePress, params.id]);

  useEffect(() => {
    if (eventInfo && eventInfo?.createdBy !== user?._id) {
      if (eventInfo?.data?.meetingStatus === "started") {
      } else if (eventInfo?.data?.meetingStatus === "ended" && !isEndedMeetingPopupVisible) {
        setEndMeetingMessage("The meeting has ended");
        setEndedMeetingPopupVisible(true);
      }
    }
  }, [eventInfo, user?._id, isEndedMeetingPopupVisible]);

  useEffect(() => {
    if(!["pending", "idle"].includes(fetchingUser) && !meetingEventToken) {
      if (user) {
        joinMeetingAsUser(params.id);
      } else {
        joinMeetingAsGuest(params.id);
      }
    }
    return () => {
      endMeetingAsGuest();
    }
  }, [fetchingUser]);

  return (
    <div>
      {renderMeetingView()}
      <MeetingModal
        show={endMeetingMessage != "You left the meeting" && isEndedMeetingPopupVisible}
        okLabel="Close Window"
        title={endMeetingMessage ?? "The Meeting has ended"}
        confirmation={endMeetingMessage ?? "The Meeting has ended"}
        proceed={() => {
          setEndedMeetingPopupVisible(false)
          if (window.history.length > 1) {
            navigate(-1);
          } else {
            window.close();
          }
        }}
      />
      <InstantMeeting
        show={isInstantMeetingVisible}
        setShow={setInstantMeetingVisible}
        Meetinglink={`/event/instant-meeting/${eventInfo?._id}`}
        Password={eventInfo?.data?.meetingPassword}
        heading="Instant Meeting"
        btnText={'Close'}
        Proceed={() => setInstantMeetingVisible(false)}
      />
    </div>
  );
};

export default EventInstantMeeting;
