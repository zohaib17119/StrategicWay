import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { use100Ms } from "src/hooks/use100Ms";
import { toast } from "react-toastify";
import { HMSPrebuilt } from "@100mslive/roomkit-react";
import moment from "moment";
import {
  joinScheduleCallAsGuestAction,
  scheduleCallDetailsAction,
} from "src/store/apps/salesAssistantCallSchedule";
import { useSalesAssistantCallSchedule } from "src/hooks/form/useSalesAssistantCallSchedule";
import { AppDispatch } from "src/store";
import MeetingPasswordModal from "src/components/Modals/MeetingPasswordModal";
import MeetingModal from "src/components/Modals/MeetingModal";
import VideoRoom from "src/pages/VideoCall";
import '../SalesScheduleMeeting/InterviewSpace.css'
const SalesScheduleMeetingGuest = () => {
  const { notification } = use100Ms();
  const {
    store: { salesCallScheduleDetail, scheduleCallToken },
  } = useSalesAssistantCallSchedule(null);
  const dispatch = useDispatch<AppDispatch>();
  const params = useParams();
  const navigate = useNavigate();
  const [togglePendingMeetingPopup, setTogglePendingMeetingPopup] =
    useState(false);
  const [toggleEndedMeetingPopup, setToggleEndedMeetingPopup] = useState(false);
  const [showMeetingPasswordModal, setShowMeetingPasswordModal] =
    useState(false);
  const [
    isGuestUserMeetingCredentialMatched,
    setIsGuestUserMeetingCredentialMatched,
  ] = useState(false);
  console.log("salesCallScheduleDetail", salesCallScheduleDetail)
  const [guestUserCredential, setGuestUserCredential] = useState(null);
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
    if (
      Number(userCredential?.password) ==
      Number(salesCallScheduleDetail?.data?.meetingPassword)
    ) {
      dispatch(joinScheduleCallAsGuestAction(params?.id));
      toggleMeetingPasswordModal();
      setIsGuestUserMeetingCredentialMatched(true);
      setGuestUserCredential(userCredential);
    } else {
      return toast.error("Meeting password is incorrect");
    }
  };
  useEffect(() => {
    if (salesCallScheduleDetail !== null) {
      if (
        salesCallScheduleDetail?.data?.meetingStatus == "pending" &&
        !togglePendingMeetingPopup
      ) {
        setTogglePendingMeetingPopup(true);
      } else if (
        salesCallScheduleDetail?.data?.meetingStatus == "started" &&
        !showMeetingPasswordModal
      ) {
        setShowMeetingPasswordModal(false);
      } else if (
        salesCallScheduleDetail?.data?.meetingStatus == "ended" &&
        !toggleEndedMeetingPopup
      ) {
        setToggleEndedMeetingPopup(true);
      }
    }
  }, [salesCallScheduleDetail]);
  useEffect(() => {
    dispatch(scheduleCallDetailsAction(params?.id));
    console.log("params?.id", params?.id)
  }, []);
  useEffect(() => {
    if (
      (notification && notification?.type == "ROOM_ENDED") ||
      notification?.type == "PEER_LEFT"
    ) {
      setToggleEndedMeetingPopup(true);
    }
  }, [notification]);
  return (
    <div>
      {isGuestUserMeetingCredentialMatched && scheduleCallToken ? (
        <div style={{ height: "100vh" }}>
          <HMSPrebuilt authToken={scheduleCallToken} onLeave={()=> setToggleEndedMeetingPopup(true)} />
        </div>
      ) : (
        <VideoRoom
          customClass="guestmeeting essityGuestmeeting"
          buttonTitle="Join Call"
          meetingType="essityGuest"
          onJoinCall={ () => setShowMeetingPasswordModal(true)}
          meetingStatus={salesCallScheduleDetail?.data?.meetingStatus}
        />
      )}
      <MeetingModal
        show={togglePendingMeetingPopup}
        onHide={toggleMeetingPendingPopup}
        okLabel={"Close Window"}
        title={"Please wait for the host to start the meeting"}
        confirmation={`${moment(salesCallScheduleDetail?.fromTime)
          .utc()
          .format("hh:mm A")} (UTC)`}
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

export default SalesScheduleMeetingGuest;
