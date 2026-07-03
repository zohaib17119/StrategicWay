import { useState, useEffect, lazy } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Col, Row } from "react-bootstrap";
import { Swiper } from "swiper/react";
import { Navigation, Pagination, } from 'swiper/modules';
import { HMSPrebuilt } from "@100mslive/roomkit-react";
import { toast } from "react-toastify";
import { FaStar } from "react-icons/fa";
import { useRecruitment } from "src/hooks/form/useRecruitment";
import { useAuth } from "src/hooks/useAuth";
import { use100Ms } from "src/hooks/use100Ms";
import { AppDispatch } from "src/store";
import {
  createMeetingPayload,
  createMeetingRatingPayload,
} from "src/business/Recruitment";
import {
  joinSportsScheduleInterviewAction,
} from "src/store/apps/recruitment";
import {
  leaveScheduleInterviewAction,
  saveInterviewDetailAction
} from 'src/store/apps/sportsRecruitment'
import {scheduleInterviewDetailAction} from "src/store/apps/sportsRecruitment";
import cloneDeep from "lodash/cloneDeep";
import { MdOutlineEdit, MdOutlineDelete } from "react-icons/md";
import Button from 'src/components/common/Button'
import Loading from "src/components/Loading";
const ConfirmationModal = lazy(() => import("src/components/Modals/ConfirmationModal"));
import HMSConferenceRoom from "src/components/HMSConfrenceRoom";
import VideoRoom from "src/pages/VideoCall";
import "./InterviewSpace.css";
import ApplicantDetailRightTab from "./ApplicantDetailRightTab";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";

const InterviewSpace = () => {
    const { permission, user } = useAuth();

  const { LocalPeer } = use100Ms();
  const { isConnected, isRecordingOn, joinCall, toggleRecording, leaveRoom } =
    use100Ms(LocalPeer);
  const {
    deleteScheduledInterview,
    updateScheduledInterviewForCandidate,
    store: {  scheduleInterviewToken },
  } = useRecruitment(null);
  const { store: { status, scheduleInterviewDetail}, } = useSportsRecruitment();
  const dispatch = useDispatch<AppDispatch>();
  const params = useParams();
  const navigate = useNavigate();
  const [interviewInfo, setInterviewInfo] = useState(
    scheduleInterviewDetail ? scheduleInterviewDetail : null
  );
  const [toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup] =
    useState(false);
  const [isCurrentUserHostOfTheMeeting, setIsCurrentUserHostOfTheMeeting] =
    useState(false);
  const [rating, setRating] = useState(0);
  const [ratingNotes, setRatingNotes] = useState("");
  const [interviewRatingToggle, setInterviewRatingToggle] = useState(false);
  const [startMeetingIfScheduleForFuture, setStartMeetingIfScheduleForFuture] =
    useState(false);
  const toggleConfirmationPopup = () => {
    setToggleConfirmationTrashPopup(!toggleConfirmationTrashPopup);
  };
  const proceedInterviewInTrash = () => {
    toggleConfirmationPopup();
    deleteScheduledInterview(interviewInfo?._id);
  };
  const checkMeetingStatus = () => {
    let currentDate = new Date();
    let meetingStartDate = new Date(interviewInfo?.fromTime);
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
    dispatch(joinSportsScheduleInterviewAction(params?.id));//test
    setStartMeetingIfScheduleForFuture(false);
  };
  const handleEndMeeting = () => {
    let currentDate = new Date();
    let meetingStartDate = new Date(interviewInfo?.fromTime);
    let currentDateInMilliseconds = currentDate?.getTime();
    let meetingStartDateInMilliseconds = new Date(
      meetingStartDate?.getTime() - 5 * 60 * 60 * 1000
    )?.getTime();
    let currentInterviewInfo = cloneDeep(interviewInfo);
    if (currentDateInMilliseconds > meetingStartDateInMilliseconds) {
      let payload = createMeetingPayload(
        currentInterviewInfo,
        "ended",
        rating,
        ratingNotes
      );
      updateScheduledInterviewForCandidate(payload, false, false, true);
      dispatch(scheduleInterviewDetailAction(params?.id));
    } else {
      let payload = createMeetingPayload(
        currentInterviewInfo,
        "pending",
        rating,
        ratingNotes
      );
      updateScheduledInterviewForCandidate(payload, false, false, true);
      dispatch(scheduleInterviewDetailAction(params?.id));
    }
    leaveRoom();
    dispatch(leaveScheduleInterviewAction(""));
  };
  const submitRating = (interviewType) => {
    if (rating == 0 || ratingNotes == "") {
      return toast.error("Please give rating and notes");
    } else if (ratingNotes == "") {
      return toast.error("Please give notes");
    } else if (rating == 0) {
      return toast.error("Please give rating");
    } else {
      const { payload } = createMeetingRatingPayload(
        rating,
        ratingNotes,
        interviewInfo,
        user
      );
      if (interviewType == "interview") {
        updateScheduledInterviewForCandidate(payload, false, false, false);
        toast.success("Added Successfully");
        setInterviewInfo((previousInterviewInfo) => {
          // Modify the previous state and return the new state
          return {
            ...previousInterviewInfo,
            // Update specific properties or nested objects
            data: {
              ...previousInterviewInfo.data,
              rating: rating, // Set rating to an empty object
            },
          };
        });
      } else {
        updateScheduledInterviewForCandidate(payload, false, true, true);
        dispatch(scheduleInterviewDetailAction(params?.id));
      }
    }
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
    dispatch(scheduleInterviewDetailAction(params?.id));
    return () => {
      dispatch(saveInterviewDetailAction(null));
    };
  }, []);
  useEffect(() => {
    const isCurrentUserIsHostOfTheMeeting =
      scheduleInterviewDetail?.data?.hosts?.filter(
        (host) => host?._id == user?._id
      );
    if (isCurrentUserIsHostOfTheMeeting?.length > 0) {
      if (scheduleInterviewDetail?.data?.meetingStatus !== "ended") {
        setIsCurrentUserHostOfTheMeeting(true);
      }
      setInterviewRatingToggle(true);
      setRating(scheduleInterviewDetail?.data?.rating?.rate);
      setRatingNotes(scheduleInterviewDetail?.data?.rating?.note);
    } else {
      setIsCurrentUserHostOfTheMeeting(false);
    }
    setInterviewInfo(scheduleInterviewDetail);
  }, [scheduleInterviewDetail]);

  return (
    <Loading
      loaded={status === "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <div className="interviewspace_main_wrapper w-100">
        <Row className="w-100">
          <Col md={9}>
            <div className="interviewer_question_section">
          <div className="interview_header">
            <div className="interview_name">
              <h2>{interviewInfo?.data?.positionId?.positionTitle}</h2>
              {!isConnected ? (
                <div className="mx-4">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/sports-recruiting/update-schedule-interview/${interviewInfo?._id}`,
                        {
                          state: {
                            interviewInfo,
                          },
                        }
                      )
                    }
                  >
                    <MdOutlineEdit className="c-primary cursor-pointer" />
                  </button>
                  <button type="button" onClick={toggleConfirmationPopup}>
                    <MdOutlineDelete className="c-secondary cursor-pointer" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>

          {isCurrentUserHostOfTheMeeting ? (
            <>
              <div className="interview_screen my-3">
                {scheduleInterviewToken ? (
                  <>
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="mb-2 w-100">
                        <>
                          <Swiper
                            modules={[Navigation, Pagination]}
                            spaceBetween={20}
                            slidesPerView={1}
                            navigation={true}
                            className="chatgrpslider interview_question_slider"
                          >
                            <div>
                            </div>
                          </Swiper>
                        </>
                      </div>
                    </div>

                    <div className="p-1 mb-3 h-100">
                      {/* <HMSConferenceRoom meetingType="interview" /> */}
                      <HMSPrebuilt authToken={scheduleInterviewToken} onLeave={()=> handleEndMeeting()} />
                      <Row>
                        <Col md={6}>
                          <div className="interviewnotes">
                            <p className="mb-2 f20">Notes</p>
                            <textarea
                              name="Notes"
                              rows={3}
                              placeholder="Enter notes here"
                              value={ratingNotes}
                              disabled={
                                interviewInfo?.data?.rating?.note ? true : false
                              }
                              onChange={(e) => {
                                setRatingNotes(e.target.value);
                              }}
                            ></textarea>
                          </div>
                        </Col>
                        <Col md={6}>
                          <div className="rating">
                            <p className="mb-2 f20">Candidate Rating</p>
                            {[...Array(5)].map((_, index) => (
                              <FaStar
                                key={index}
                                onClick={() =>
                                  interviewInfo?.data?.rating?.rate == 0 &&
                                  setRating(index + 1)
                                }
                                color={index < rating ? "gold" : "gray"}
                                size={24}
                                style={{ cursor: "pointer" }}
                              />
                            ))}
                          </div>
                        </Col>
                        {interviewInfo?.data?.rating?.rate == 0 &&
                        interviewInfo?.data?.rating?.note == "" ? (
                          <Col md={12}>
                            <Button
                              type="submit"
                              label="Submit"
                              onClick={() => submitRating("interview")}
                              customClasses="videoSpaceBtn"
                              variant="secondary"
                            />
                          </Col>
                        ) : null}
                      </Row>
                    </div>
                  </>
                ) : (
                  <>
                    <VideoRoom
                      customClass="adminmeeting"
                      buttonTitle={
                        interviewInfo?.data?.meetingStatus == "pending"
                          ? "Join Call"
                          : interviewInfo?.data?.meetingStatus == "started"
                          ? "Join Call"
                          : interviewInfo?.data?.meetingStatus
                      }
                      meetingStatus={interviewInfo?.data?.meetingStatus}
                      onJoinCall={() => checkMeetingStatus()}
                    />
                  </>
                )}
              </div>
            </>
          ) : null}
          {interviewInfo?.data?.meetingStatus == "ended" && (
            <Row>
              {interviewRatingToggle ? (
                <>
                  <Col md={6}>
                    <div className="interviewnotes">
                      <p className="mb-2 f20">Notes</p>
                      <textarea
                        name="Notes"
                        rows={3}
                        placeholder="Enter notes here"
                        value={ratingNotes}
                        disabled={
                          interviewInfo?.data?.rating?.note ? true : false
                        }
                        onChange={(e) => {
                          setRatingNotes(e.target.value);
                        }}
                      ></textarea>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="rating">
                      <p className="mb-2 f20">Candidate Rating</p>
                      {[...Array(5)].map((_, index) => (
                        <FaStar
                          key={index}
                          onClick={() =>
                            interviewInfo?.data?.rating?.rate == 0 &&
                            setRating(index + 1)
                          }
                          color={index < rating ? "gold" : "gray"}
                          size={24}
                          style={{ cursor: "pointer" }}
                        />
                      ))}
                    </div>
                  </Col>
                  {interviewInfo?.data?.rating?.rate == 0 &&
                  interviewInfo?.data?.rating?.note == "" ? (
                    <Col md={12}>
                      <Button
                        type="submit"
                        label="Submit"
                        onClick={() => submitRating("")}
                        customClasses="videoSpaceBtn"
                        variant="secondary"
                      />
                    </Col>
                  ) : null}
                </>
              ) : (
                <Col md={12}>
                  <Button
                    type="submit"
                    label="Rate"
                    onClick={() =>
                      setInterviewRatingToggle(!interviewRatingToggle)
                    }
                    customClasses="videoSpaceBtn"
                    variant="secondary"
                  />
                </Col>
              )}
            </Row>
          )}
            </div>
          </Col>
          <Col md={3} className="p-0">
          </Col>
        </Row>
        <ConfirmationModal
          show={toggleConfirmationTrashPopup}
          onHide={toggleConfirmationPopup}
          okLabel={startMeetingIfScheduleForFuture ? "Continue" : "OK"}
          cancelLabel={"Cancel"}
          title={"Confirmation !"}
          confirmation={
            startMeetingIfScheduleForFuture
              ? "Are you willing to start the meeting"
              : "Are you sure you want to delete the interview?"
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
              proceedInterviewInTrash();
            }
          }}
        />
      </div>
    </Loading>
  );
};

export default InterviewSpace;
