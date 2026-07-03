import { useState, useEffect, lazy } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Col, Row } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, } from 'swiper/modules';
import { HMSPrebuilt } from "@100mslive/roomkit-react";
import { toast } from "react-toastify";
import { FaStar, FaTimes } from "react-icons/fa";
import { useRecruitment } from "src/hooks/form/useRecruitment";
import { useAuth } from "src/hooks/useAuth";
import { use100Ms } from "src/hooks/use100Ms";
import { AppDispatch } from "src/store";
import {
  createMeetingPayload,
  createMeetingRatingPayload,
} from "src/business/Recruitment";
import {
  scheduleInterviewDetailAction,
  joinScheduleInterviewAction,
  saveInterviewDetailAction,
  leaveScheduleInterviewAction,
} from "src/store/apps/recruitment";
import cloneDeep from "lodash/cloneDeep";
import { MdOutlineEdit } from "react-icons/md";     // MdOutlineEdit
import { MdOutlineDelete } from "react-icons/md";
import Button from 'src/components/common/Button'
import Loading from "src/components/Loading";
const ConfirmationModal = lazy(() => import("src/components/Modals/ConfirmationModal"));
import VideoRoom from "src/pages/VideoCall";
import "./InterviewSpace.css";
import ApplicantDetailRightTab from "./ApplicantDetailRightTab";

const InterviewSpace = () => {
    const { user } = useAuth();

  const { LocalPeer } = use100Ms();
  const { isConnected, isRecordingOn, toggleRecording, leaveRoom } = use100Ms(LocalPeer);
  const {
    deleteScheduledInterview,
    updateScheduledInterviewForCandidate,
    addCandidateRating,
    store: { status, scheduleInterviewDetail, scheduleInterviewToken },
  } = useRecruitment(null);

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
  const [interviewRatingToggle, setInterviewRatingToggle] = useState(true);
  const [startMeetingIfScheduleForFuture, setStartMeetingIfScheduleForFuture] =
    useState(false);
  const [comments, setComments] = useState(false);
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
    dispatch(joinScheduleInterviewAction(params?.id));
    setStartMeetingIfScheduleForFuture(false);
  };
  const handleEndMeeting = async (isLeaving = false) => {
    let currentInterviewInfo = cloneDeep(interviewInfo);
    if (!isLeaving) {
      let payload = createMeetingPayload(
        currentInterviewInfo,
        "completed",
        rating,
        ratingNotes
      );
      await updateScheduledInterviewForCandidate(payload, false, false, true);
    }
    await leaveRoom();
    dispatch(scheduleInterviewDetailAction(params?.id));
    dispatch(leaveScheduleInterviewAction(""));
  };
  const submitRating = (interviewType) => {
    setComments(false);
    if (rating == 0) {
      return toast.error("Please give rating");
    } else {
      const { payload } = createMeetingRatingPayload(
        rating,
        ratingNotes,
        interviewInfo,
        user
      );
      if (interviewType == "interview") {
        addCandidateRating(payload);
        toast.success("Added Successfully");

        setInterviewInfo((previousInterviewInfo) => {
          // Modify the previous state and return the new state

          return {
            ...previousInterviewInfo,
            // Update specific properties or nested objects
            data: {
              ...previousInterviewInfo.data,
              rating: rating,
            },

          };
        });
      } else {
        addCandidateRating(payload);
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
  const ratingsArray = interviewInfo?.ratings || [];
  const totalRatings = ratingsArray.reduce((acc, ratingObj) => acc + ratingObj.rating, 0);
  const averageRating = ratingsArray.length ? totalRatings / ratingsArray.length : 0;
  const currentUserId = user?._id; // Replace with the actual current user ID
  const userRating = interviewInfo?.ratings?.find(rating => rating.user._id === currentUserId);
  const hasRated = !!userRating;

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
                  <h2>{interviewInfo?.data?.meetingStatus != "completed" ? interviewInfo?.data?.jobId?.jobTitle : interviewInfo?.data?.invitedCandidates?.[0]?.applicantName}</h2>
                  {!scheduleInterviewToken && interviewInfo?.data?.meetingStatus != "completed" && Boolean(Object.keys(interviewInfo ?? {}).length) ? (
                    <div className="mx-4">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/recruiting/update-schedule-interview/${interviewInfo?._id}`,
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
                      <Button
                        label={"Mark as Complete"}
                        onClick={() => handleEndMeeting(false)}
                      />
                    </div>
                  ) : null}
                </div>
              </div>

              {isCurrentUserHostOfTheMeeting && interviewInfo?.data?.meetingStatus != "completed" ? (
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
                                  {interviewInfo?.data?.jobId
                                    ?.enteredInterviewQuestions?.length > 0
                                    ? interviewInfo?.data?.jobId?.enteredInterviewQuestions?.map(
                                      (question, index) => {
                                        return (
                                          <SwiperSlide>
                                          </SwiperSlide>
                                        );
                                      }
                                    )
                                    : null}
                                </div>
                              </Swiper>
                            </>
                          </div>
                        </div>

                        <div className="p-1 mb-3 h-100 meeting-room">
                          {/* <HMSConferenceRoom meetingType="interview" /> */}
                          <HMSPrebuilt authToken={scheduleInterviewToken} onLeave={() => handleEndMeeting(true)} />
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
              {interviewInfo?.data?.meetingStatus == "completed" && (

                <Row>
                  {interviewRatingToggle ? (
                    <>
                      <Col md={12} className="mt-3 mb-4">
                        {[...Array(5)].map((_, index) => (
                          <FaStar
                            key={index}
                            color={index < averageRating ? "#F5A41D" : "#929292"}
                            size={24}
                            style={{ cursor: "pointer" }}
                          />
                        ))}
                      </Col>
                      <Col md={8}>

                        <div className="interview-replay">
                          <h3>Interview</h3>
                          <video width="100%" controls>
                            <source src={interviewInfo?.data?.interviewRecording?.url} type="video/mp4" />
                            Your browser does not support the video tag.
                          </video>
                          <p className="no-recording">
                            {!interviewInfo?.data?.interviewRecording?.url && "there is no recording available for this interview"}
                          </p>
                        </div>
                      </Col>
                      <Col md={8}>
                        <div className="interviewnotes">
                          <div className="notes-heading"> <h3 className="mb-2">Notes</h3>
                            {!comments && !hasRated && <button onClick={() => setComments(true)}>+ Add Notes</button>}
                          </div>
                          {ratingsArray.map((ratingObj, index) => (
                            <div className="given-notes mb-4" key={index}>
                              <div className="notes-heading">
                                <p>{`${ratingObj?.user?.firstName} ${ratingObj?.user?.lastName}'s notes`}</p>
                                <div>
                                  {[...Array(5)].map((_, starIndex) => (
                                    <FaStar
                                      key={starIndex}
                                      color={starIndex < ratingObj.rating ? "#F5A41D" : "#929292"}
                                      size={24}
                                      style={{ cursor: "pointer" }}
                                    />
                                  ))}
                                </div>
                              </div>
                              <p className="my-2">{ratingObj?.message}</p>
                            </div>
                          ))}

                        </div>
                      </Col>
                      <Col md={8}>
                        {comments && !hasRated && (
                          <div className="interviewnotes">
                            <h3>{user?.firstName} {user?.lastName}'s notes</h3>
                            <textarea
                              name="Notes"
                              rows={3}
                              placeholder="Enter notes here"
                              value={ratingNotes}
                              disabled={hasRated}
                              onChange={(e) => {
                                setRatingNotes(e.target.value);
                              }}
                            ></textarea>
                            <div className="cancel-button">
                              <FaTimes onClick={() => setComments(false)} />
                            </div>
                          </div>
                        )}

                        <div className="rating">
                          <p className="mb-1 f20">Rate this candidate</p>
                          {[...Array(5)].map((_, index) => (
                            <FaStar
                              key={index}
                              onClick={() => !hasRated && setRating(index + 1)}
                              color={index < rating ? "#F5A41D" : "#929292"}
                              size={24}
                              style={{ cursor: "pointer" }}
                            />
                          ))}
                        </div>
                      </Col>
                      {!hasRated ? (
                        <Col md={8} px="0">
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
            <div className="candidate_details_tab">
              <ApplicantDetailRightTab />
            </div>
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
