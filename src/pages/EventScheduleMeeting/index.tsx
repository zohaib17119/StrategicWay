import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { HMSPrebuilt } from "@100mslive/roomkit-react";
import { toast } from "react-toastify";
import { useAuth } from "src/hooks/useAuth";
import { useEventSchedule } from "src/hooks/form/useEventSchedule";
import { useAppSelector } from "src/store";
import MeetingModal from "src/components/Modals/MeetingModal";
import InstantMeeting from "src/components/Modals/InstantMeeting";
import '../SalesScheduleMeeting/InterviewSpace.css';
import JoinMeetingPassword from "src/components/JoinMeetingPassword";
import UserJoinMeetingModal from "src/components/Modals/UserJoinMeetingModal";
import { useFireStore } from "src/hooks/useFirestore";
import { selectRecordingState, selectRoomState } from "@100mslive/hms-video-store";
import Loader from "src/components/Loader";
import RobiSalesConsultant from "../RobiSalesConsultant";

const EventScheduleMeeting: React.FC = () => {
  const { store: { status, eventInfo, meetingEventToken, firebaseEventInfo }, joinMeetingAsUser, joinMeetingAsGuest, endMeeting, endMeetingAsGuest, realtimeScheduleMeetingHandler } = useEventSchedule(null);
  const { user, loginStatus } = useAuth();
  const fetchingUser = loginStatus // useAppSelector((state) => state.auth.status);

  const { fireStore, collection, query, where, updateDataInFireStore } = useFireStore();
  let unsubscribe: any;
  const params = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [isEndedMeetingPopupVisible, setEndedMeetingPopupVisible] = useState(false);
  const [isInstantMeetingVisible, setInstantMeetingVisible] = useState(false);
  const [isGuestUserCredentialMatched, setGuestUserCredentialMatched] = useState(false);
  const [userJoinMeeting, setUserJoinMeeting] = useState(false);
  const [guestUserWaitingForApproval, setGuestUserWaitingForApproval] = useState(false);
  const [guestUserRequestRejected, setGuestUserRequestRejected] = useState(false);
  const [eventJoinRequests, setEventJoinRequests] = useState([]);
  const [guestUserId, setGuestUserId] = useState(0);
  const [loading, setLoading] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [endMeetingMessage, setEndMeetingMessage] = useState("")
  const [isBeingRecordingShown, setIsBeingRecordingShown] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const prebuiltRef = useRef(null);
  const [isMeetingEnded, setIsMeetingEnded] = useState(false)
  const [hasJoined, setHasJoined] = useState(false);
  const [showRobiInterviewer, setShowRobiInterviewer] = useState(true);

  const handleJoin = () => {
    setHasJoined(true);
  };

  const knowledgeBase = eventInfo?.prompt;
  const workspaceId = eventInfo?.workspaceId;
  const workspaceFolderId = eventInfo?.workspaceFolderId;

  useEffect(() => {
    // Check if the HMSPrebuilt reference is ready
    if (prebuiltRef.current) {
     const { hmsNotifications, hmsStore } = prebuiltRef.current;
 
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

     // Attach the notification listener
     hmsNotifications?.onNotification((notification) => {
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

     hmsStore?.subscribe(currentRoomState => console.log("currentRoomState", currentRoomState), selectRoomState);

   }
 
   // Cleanup the listener when the component unmounts
   return () => {
     if (prebuiltRef.current) {
       prebuiltRef.current.hmsNotifications?.off?.("onNotification");
     }
   };
   }, [prebuiltRef.current, user, meetingEventToken, isGuestUserCredentialMatched]);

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
      endMeetingAsGuest();
      setEndedMeetingPopupVisible(true);
    }
    setIsMeetingEnded(true)
  };
 
  
  const handleNameChange = (name) => {
    setGuestName(name);
  };

  const handleDonePress = (credential: any) => {
    const userCredential = credential;
    console.log("userCredential", userCredential)
    if (Number(userCredential?.password) === Number(eventInfo?.data?.meetingPassword)) {
      setGuestUserCredentialMatched(true);
    } else {
      toast.error("Meeting password is incorrect userCredential");
    }
  };

  const renderMeetingView = useCallback(() => {
    const isHost = user !== null && eventInfo?.createdBy == user?._id;
    const shouldRenderMeeting = (isGuestUserCredentialMatched && meetingEventToken)  || (meetingEventToken && eventInfo?.data?.eventPrivacy === "Public" && eventInfo?.businessId == user?.businessId);

    // Check if the meeting has ended
    if (isMeetingEnded) {
        navigate(-1);
    }
    if ((isHost || shouldRenderMeeting) && !isMeetingEnded) {
      return (
        <div style={{ height: "100vh" }} className={`${eventInfo?.interviewType == "ai" ? "AiInterviewMain" : ""} ${isRecording && !isHost ? "GuestRecording" : ""}`}>
          {isHost && meetingEventToken && (
            <>
              <button onClick={() => setInstantMeetingVisible(true)} className="userinfo_button mb-5 z-2">
                Meeting Info <span>&#x27A4;</span>
              </button>
              {/* {firebaseEventInfo?.peopleRequests?.filter(val => val?.status == "requested").length > 0 && 
              <button onClick={() => setUserJoinMeeting(true)} className="userinfo_button joinreq_button z-2">
                Joining Requests
              </button>
              } */}
            </>
          )}
          {isRecording && !isHost && (
              <div className={`MeetingBeingrecorded z-2`}>
                 This meeting is being recorded
              </div>
            )}
          {
            (meetingEventToken && !isMeetingEnded) ?
            <>
              <HMSPrebuilt onJoin={handleJoin} ref={prebuiltRef} authToken={meetingEventToken} onLeave={() => {handleLeaveMeeting(); setShowRobiInterviewer(false);}} />
              {hasJoined && eventInfo?.interviewType == "ai" && showRobiInterviewer && <RobiSalesConsultant hasJoined={hasJoined} knowledgeBase={knowledgeBase} workspaceId={workspaceId} workspaceFolderId={workspaceFolderId} />}
            </>  
              : null
          }
        </div>
      );
    }else if (!eventInfo && status != "error" && !isMeetingEnded) {
      return (
        <Loader />
      )
    }

    return (
      <JoinMeetingPassword handleDonePress={handleDonePress} guestUserWaitingForApproval={guestUserWaitingForApproval} guestUserRequestRejected={guestUserRequestRejected} user={user} onNameChange={handleNameChange} />
    );
  }, [user, meetingEventToken, isGuestUserCredentialMatched, guestUserWaitingForApproval, guestUserRequestRejected, firebaseEventInfo , isRecording, status, isMeetingEnded , hasJoined]);


  const attachMeetingListenerToListenRealtimeUpdates = async () => {
    const collectionRef = collection(fireStore, "schedules");
    if (loading) return; // Prevent multiple fetches
    setLoading(true);
    let queries = query( collectionRef, where("scheduleId", "==", params?.id) );
    unsubscribe = await realtimeScheduleMeetingHandler(
      `schedules`,
      queries,
      false,
      "",
    );
    setLoading(false);
  };

  const updateRequestStatus = async (requestStatus, index) => {
    const meetingRequestInfo = {
      ...firebaseEventInfo,
      peopleRequests: firebaseEventInfo.peopleRequests.map((request, i) => 
        i === index ? { ...request, status: requestStatus } : request
      )
    };
    await updateDataInFireStore(
      meetingRequestInfo?.id,
      meetingRequestInfo,
      `schedules`
    );
  };

  const updateScheduleMeetingStatus = async (status) => {
    const meetingRequestInfo = {
      ...firebaseEventInfo,
      meetingStatus: status
    };
    await updateDataInFireStore(
      meetingRequestInfo?.id,
      meetingRequestInfo,
      `schedules`
    );
  }

  useEffect(() => {
    if (eventInfo && eventInfo?.createdBy !== user?._id) {
      if (eventInfo?.data?.meetingStatus === "started") {
      } else if (eventInfo?.data?.meetingStatus === "ended" && !isEndedMeetingPopupVisible) {
        setEndedMeetingPopupVisible(true);
      }
    } else {
      updateScheduleMeetingStatus('started');
    }
  }, [eventInfo]);

  useEffect(()=>{
    if (firebaseEventInfo !== null) {
      if (firebaseEventInfo?.peopleRequests?.length > 0 && firebaseEventInfo?.peopleRequests?.length !== eventJoinRequests?.length && eventInfo && eventInfo?.createdBy == user?._id) {
        toast.success('Someone wants to join the call');
        setEventJoinRequests(firebaseEventInfo?.peopleRequests);
      }
      if (firebaseEventInfo?.peopleRequests?.length > 0) {
        let currentGuestUserIsPresent = [];
        if (user) {
          currentGuestUserIsPresent = firebaseEventInfo?.peopleRequests?.filter((guestUser)=> guestUser?.id == user?._id);
        } else {
          currentGuestUserIsPresent = firebaseEventInfo?.peopleRequests?.filter((guestUser)=> guestUser?.id == guestUserId);
        }
        if (currentGuestUserIsPresent?.length > 0) {
          if (String(currentGuestUserIsPresent[0]?.status).toLowerCase() == 'accept') {
            setGuestUserWaitingForApproval(false);
            setGuestUserCredentialMatched(true);
          } else if (String(currentGuestUserIsPresent[0]?.status).toLowerCase() == 'reject') {
            setGuestUserWaitingForApproval(false);
            setGuestUserRequestRejected(true);
          }
        }
      }
    }
  },[firebaseEventInfo])

  useEffect(() => {
   if(!["pending", "idle"].includes(fetchingUser) && !meetingEventToken) {
      if (user) {
        joinMeetingAsUser(params.id);
      } else {
        joinMeetingAsGuest(params.id);
      }
    }
    attachMeetingListenerToListenRealtimeUpdates();
    return ()=> {
      endMeetingAsGuest();
      if (unsubscribe) {
        unsubscribe();
      }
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
        Meetinglink={`/event/schedule-meeting/${eventInfo?._id}`}
        Password={eventInfo?.data?.meetingPassword}
        heading={eventInfo?.data?.eventName}
        btnText={'Close'}
        Proceed={() => setInstantMeetingVisible(false)}
      />
      <UserJoinMeetingModal
       show={userJoinMeeting}
       setShow={setUserJoinMeeting}
       userName="test user"
       requestList={firebaseEventInfo}
       heading="Someone wants to join this call"
       Proceed={(requestStatus,index) => {
        updateRequestStatus(requestStatus, index);
      }}
       />
    </div>
  );
};

export default EventScheduleMeeting;
