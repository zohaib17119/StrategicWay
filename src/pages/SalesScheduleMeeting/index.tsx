import { useState, useEffect, lazy } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useSalesAssistantCallSchedule } from "src/hooks/form/useSalesAssistantCallSchedule";
import { useAuth } from "src/hooks/useAuth";
import { use100Ms } from "src/hooks/use100Ms";
import { HMSPrebuilt } from "@100mslive/roomkit-react";
import { AppDispatch } from "src/store";
import { createMeetingPayload } from "src/business/SalesAssistantCallSchedule";
import {
  joinScheduleCallAction,
  saveCallDetailAction,
  leaveScheduleCallAction,
} from "src/store/apps/salesAssistantCallSchedule";
import { scheduleCallDetailsAction } from "src/store/apps/salesAssistantCallSchedule";
import cloneDeep from "lodash/cloneDeep";
import Loading from "src/components/Loading";
const ConfirmationModal = lazy(
  () => import("src/components/Modals/ConfirmationModal")
);
import VideoRoom from "src/pages/VideoCall";
import "./InterviewSpace.css";
import Heading from "src/components/common/Heading";
import { Col, Row } from "react-bootstrap";
import Profile from "src/components/MeetingCandidateProfile"

const SalesScheduleMeeting = () => {
    const { permission, user } = useAuth();

  const { LocalPeer } = use100Ms();
  const { isConnected, isRecordingOn, toggleRecording, leaveRoom } =
    use100Ms(LocalPeer);
  const {
    deleteScheduledCall,
    updateScheduledCallForSalesPerson,
    store: { status, salesCallScheduleDetail, scheduleCallToken },
  } = useSalesAssistantCallSchedule(null);
  const dispatch = useDispatch<AppDispatch>();
  const params = useParams();
  const navigate = useNavigate();
  const [callMeetingInfo, setCallMeetingInfo] = useState(
    salesCallScheduleDetail ? salesCallScheduleDetail : null
  );
  const [toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup] =
    useState(false);
  const [isCurrentUserHostOfTheMeeting, setIsCurrentUserHostOfTheMeeting] =
    useState(false);
  const [rating, setRating] = useState(0);
  const [ratingNotes, setRatingNotes] = useState("");
  const [startMeetingIfScheduleForFuture, setStartMeetingIfScheduleForFuture] =
    useState(false);
  const toggleConfirmationPopup = () => {
    setToggleConfirmationTrashPopup(!toggleConfirmationTrashPopup);
  };
  const checkMeetingStatus = () => {
    let currentDate = new Date();
    let meetingStartDate = new Date(callMeetingInfo?.fromTime);
    let currentDateInMilliseconds = currentDate?.getTime();
    let meetingStartDateInMilliseconds = new Date(
      meetingStartDate?.getTime() - 5 * 60 * 60 * 1000
    )?.getTime();
    if (currentDateInMilliseconds < meetingStartDateInMilliseconds) {
      setStartMeetingIfScheduleForFuture(true);
      toggleConfirmationPopup();
    } else {
      handleJoinCall();
    }
  };
  const handleJoinCall = () => {
    if (callMeetingInfo?.data?.meetingStatus == "pending") {
      let currentCallInfo = cloneDeep(callMeetingInfo);
      let payload = createMeetingPayload(
        currentCallInfo,
        "started",
        rating,
        ratingNotes
      );
      updateScheduledCallForSalesPerson(payload, false, false, true);
      dispatch(scheduleCallDetailsAction(params?.id));
    }
    dispatch(joinScheduleCallAction(params?.id));
    setStartMeetingIfScheduleForFuture(false);
  };
  const proceedCallInTrash = () => {
    toggleConfirmationPopup();
    deleteScheduledCall(callMeetingInfo?._id);
  };
  const handleEndMeeting = () => {
    let currentDate = new Date();
    let meetingStartDate = new Date(callMeetingInfo?.fromTime);
    let currentDateInMilliseconds = currentDate?.getTime();
    let meetingStartDateInMilliseconds = new Date(
      meetingStartDate?.getTime() - 5 * 60 * 60 * 1000
    )?.getTime();
    let currentCallInfo = cloneDeep(callMeetingInfo);
    if (currentDateInMilliseconds > meetingStartDateInMilliseconds) {
      let payload = createMeetingPayload(
        currentCallInfo,
        currentCallInfo?.meetingStatus,
        rating,
        ratingNotes
      );
      updateScheduledCallForSalesPerson(payload, false, false, true);
    } else {
      let payload = createMeetingPayload(
        currentCallInfo,
        "pending",
        rating,
        ratingNotes
      );
      updateScheduledCallForSalesPerson(payload, false, false, true);
    }
    leaveRoom();
    dispatch(leaveScheduleCallAction(""));
    setTimeout(() => {
      navigate(-1);
    }, 250);
  };
  useEffect(() => {
    if (isConnected) {
      leaveRoom();
    }
    return () => {
      leaveRoom();
    };
  }, []);
  useEffect(() => {
    if (isConnected && !isRecordingOn) {
      toggleRecording();
    }
  }, [isConnected]);
  useEffect(() => {
    dispatch(scheduleCallDetailsAction(params?.id));
    return () => {
      dispatch(saveCallDetailAction(null));
    };
  }, []);
  useEffect(() => {
    const isCurrentUserIsHostOfTheMeeting =
      salesCallScheduleDetail?.data?.hosts?.filter(
        (host) => host?._id == user?._id
      );
    if (isCurrentUserIsHostOfTheMeeting?.length > 0) {
      if (salesCallScheduleDetail?.data?.meetingStatus !== "ended") {
        setIsCurrentUserHostOfTheMeeting(true);
      }
      setRating(salesCallScheduleDetail?.data?.rating?.rate);
      setRatingNotes(salesCallScheduleDetail?.data?.rating?.note);
    } else {
      setIsCurrentUserHostOfTheMeeting(false);
    }
    setCallMeetingInfo(salesCallScheduleDetail);
  }, [salesCallScheduleDetail]);
  const [showProfile, setShowProfile] = useState(false);

  // Function to toggle the showProfile state
  const toggleProfileVisibility = () => {
    setShowProfile(!showProfile);
  };


  return (
    <Loading
      loaded={status === "pending" ? false : true}
      loaderContainerClass="loaderContainerStyle"
      loaderWrapperClass=""
    >
      <Row className="mt-3">

        <Col md={6}>
          {
            scheduleCallToken == "" ? <Heading label="Meeting" variant="heading1" /> : null
          }

        </Col>
      </Row>

      <div className="interviewspace_main_wrapper">

        <div className="interviewer_question_section">

          <div className="interview_header">
            <div className="interview_name">
              <h2>Meeting with: {callMeetingInfo?.data?.name}</h2>
            </div>
          </div>

          {isCurrentUserHostOfTheMeeting ? (
            <>
              <div className="main_screen">
                <div className="interview_screen my-3">
                  {scheduleCallToken !== "" ? (
                    <>
                      <div className=" mb-3 h-100">
                        {/* <HMSConferenceRoom meetingType="interview" /> */}
                        <HMSPrebuilt  authToken={scheduleCallToken} onLeave={() => handleEndMeeting()} />
                        <div className="py-4">
                          {callMeetingInfo?.data?.conversationSummary && (
                            <>
                              <Heading label="Conversation Recap" customClasses="f20 graphik-reg" />
                              <p className={`f14 graphik-reg color-grey mt-2 conversationRecap`}>
                                {callMeetingInfo?.data?.conversationSummary}
                              </p>
                            </>
                          )}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <VideoRoom
                        customClass="adminmeeting"
                        buttonTitle={
                          callMeetingInfo?.data?.meetingStatus == "pending"
                            ? "Join Call"
                            : callMeetingInfo?.data?.meetingStatus == "started"
                              ? "Join Call"
                              : callMeetingInfo?.data?.meetingStatus
                        }
                        meetingStatus={callMeetingInfo?.data?.meetingStatus}
                        onJoinCall={() => checkMeetingStatus()}
                        conversationRecap={callMeetingInfo?.data?.conversationSummary}
                        buttonLoading={status == 'pending' ? true : false}
                      />
                    </>
                  )}
                </div>
                <div>
                  {showProfile ? (
                    <div className="interviewRightTabs mt-4">
                      <Profile
                        candidateInfo={callMeetingInfo}
                      />
                      {/* Close button inside the Profile component's container */}
                      <button onClick={toggleProfileVisibility} className="close_userinfo">X</button>
                    </div>
                  ) : (
                    // Button to show the Profile component
                    <button onClick={toggleProfileVisibility} className="userinfo_button">
                      User Info <span>&#x27A4;</span> 
                    </button>
                  )}
                </div>
              </div>

            </>
          ) : null}
        </div>

      </div>

      <ConfirmationModal
        show={toggleConfirmationTrashPopup}
        onHide={toggleConfirmationPopup}
        okLabel={startMeetingIfScheduleForFuture ? "Continue" : "OK"}
        cancelLabel={"Cancel"}
        title={"Confirmation !"}
        confirmation={
          startMeetingIfScheduleForFuture
            ? "Are you willing to start the meeting"
            : "Are you sure you want to delete the scheduled call?"
        }
        cancel={() => {
          toggleConfirmationPopup();
          navigate(-1);
        }}
        proceed={() => {
          if (startMeetingIfScheduleForFuture) {
            setToggleConfirmationTrashPopup(false);
            handleJoinCall();
          } else {
            proceedCallInTrash();
          }
        }}
      />
    </Loading>
  );
};

export default SalesScheduleMeeting;
