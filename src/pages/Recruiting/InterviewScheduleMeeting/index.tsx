import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { HMSPrebuilt } from "@100mslive/roomkit-react";
import { toast } from "react-toastify";
import {
  joinScheduleInterviewAction,
  joinScheduleInterviewAsGuestAction,
  openScheduleInterviewDetailAction,
  scheduleInterviewDetailAction,
} from "src/store/apps/recruitment";
import { AppDispatch } from "src/store";
import cloneDeep from "lodash/cloneDeep";
import moment from 'moment-timezone';
import MeetingPasswordModal from "src/components/Modals/MeetingPasswordModal";
import MeetingModal from "src/components/Modals/MeetingModal";
import VideoRoom from "src/pages/VideoCall";
import '../../SalesScheduleMeeting/InterviewSpace.css'
import RobiInterviewer from "src/pages/RobiInterviewer";
import { createMeetingPayload, } from "src/business/Recruitment";
import { useRecruitment } from "src/hooks/form/useRecruitment";
const InterviewScheduleMeeting = () => {
  const store = useSelector((state: any) => state.recruitment);
  const dispatch = useDispatch<AppDispatch>();
  const params = useParams();
  const navigate = useNavigate();
  const [togglePendingMeetingPopup, setTogglePendingMeetingPopup] =
    useState(true);
  const [toggleEndedMeetingPopup, setToggleEndedMeetingPopup] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);
  const [rating, setRating] = useState(0);
  const [ratingNotes, setRatingNotes] = useState("");
  const [showMeetingPasswordModal, setShowMeetingPasswordModal] =
    useState(false);
    const [showRobiInterviewer, setShowRobiInterviewer] = useState(true);
  const [
    isGuestUserMeetingCredentialMatched,
    setIsGuestUserMeetingCredentialMatched,
  ] = useState(false);
  const {
      updateScheduledInterviewForCandidate,
    } = useRecruitment(null);
  const [guestUserCredential, setGuestUserCredential] = useState(null);
  const interviewInfo =
    store && store?.scheduleInterviewDetail
      ? store?.scheduleInterviewDetail
      : null;
  const toggleMeetingPasswordModal = () => {
    setShowMeetingPasswordModal(!showMeetingPasswordModal);
  };
  const toggleMeetingPendingPopup = () => {
    setTogglePendingMeetingPopup(!togglePendingMeetingPopup);
  };
  const toggleMeetingEndedPopup = () => {
    setToggleEndedMeetingPopup(!toggleEndedMeetingPopup);
  };
  const onHandleProceed = () => {
    navigate(-1);
  };
  const handleDonePress = (credential) => {
    const userCredential = credential;
    console.log("userCredential", userCredential)
    if (
      Number(userCredential?.password) ==
      Number(store?.scheduleInterviewDetail?.data?.meetingPassword)
    ) {
      dispatch(joinScheduleInterviewAsGuestAction(params?.id));
      toggleMeetingPasswordModal();
      setIsGuestUserMeetingCredentialMatched(true);
      setGuestUserCredential(userCredential);
    } else {
      return toast.error("Meeting password is incorrect");
    }
  };
  const handleJoin = () => {
    setHasJoined(true);
  };

  const knowledgeBase = store?.scheduleInterviewDetail?.prompt;
  
  useEffect(() => {
    if (interviewInfo !== null) {
      if (
        interviewInfo?.data?.meetingStatus == "pending" &&
        !togglePendingMeetingPopup
      ) {
        setTogglePendingMeetingPopup(true);
      } else if (
        interviewInfo?.data?.meetingStatus == "started" &&
        !showMeetingPasswordModal
      ) {
        setTogglePendingMeetingPopup(false);
        setShowMeetingPasswordModal(true);
      } else if (
        interviewInfo?.data?.meetingStatus == "ended" &&
        !toggleEndedMeetingPopup
      ) {
        setToggleEndedMeetingPopup(true);
      }
    }
  }, [interviewInfo]);
  useEffect(() => {
    dispatch(openScheduleInterviewDetailAction(params?.id));
  }, []);
  
  
  const handleJoinCall = () => {
      if (interviewInfo?.data?.meetingStatus == "pending") {
        let currentInterviewInfo = cloneDeep(interviewInfo);
        let payload = createMeetingPayload(
          currentInterviewInfo,
          "started",
          rating,
          ratingNotes
        );
        updateScheduledInterviewForCandidate(payload, false, false, true);
        dispatch(scheduleInterviewDetailAction(params?.id));
      }
      dispatch(joinScheduleInterviewAction(params?.id));
    };

    useEffect(() => {
      if (
        store?.scheduleInterviewDetail?.interviewType === "ai" &&
        interviewInfo?.data?.meetingStatus !== "started"
      ) {
        handleJoinCall();
      }
    }, [store?.scheduleInterviewDetail?.interviewType]);

  return (
    <div className={`${store?.scheduleInterviewDetail?.interviewType == "ai" ? "AiInterviewMain" : ""}`}>
      {isGuestUserMeetingCredentialMatched && store?.scheduleInterviewToken ? (
        <div style={{ height: "100vh" }}>
          {/* <HMSConferenceRoom meetingType="interview" /> */}
          <HMSPrebuilt onJoin={handleJoin} authToken={store?.scheduleInterviewToken} onLeave={()=> {setToggleEndedMeetingPopup(true);  setShowRobiInterviewer(false);}}/>
          {hasJoined && store?.scheduleInterviewDetail?.interviewType == "ai" && showRobiInterviewer && <RobiInterviewer hasJoined={hasJoined} knowledgeBase={knowledgeBase} />}
        </div>
      ) : (
        <VideoRoom
          customClass="guestmeeting"
          buttonTitle="ended"
          meetingStatus={interviewInfo?.data?.meetingStatus}
        />
      )}
        <MeetingModal
          show={togglePendingMeetingPopup}
          onHide={toggleMeetingPendingPopup}
          okLabel={"Close Window"}
          title={"Please wait for the host to start the meeting"}
          confirmation={moment(interviewInfo?.fromTime)
            .tz('America/New_York')
            .format("hh:mm A")}
          proceed={() => onHandleProceed()}
        />
      <MeetingPasswordModal
        show={showMeetingPasswordModal}
        backdrop="static"
        keyboard={false}
        onHide={() => toggleMeetingPasswordModal()}
        proceed={(credential) => handleDonePress(credential)}
      />
      <MeetingModal
        show={toggleEndedMeetingPopup}
        onHide={toggleMeetingEndedPopup}
        okLabel={"Close Window"}
        title={"The Meeting has ended"}
        confirmation={"The Meeting has ended"}
        proceed={() => onHandleProceed()}
      />
    </div>
  );
};

export default InterviewScheduleMeeting;
