import { useState, useEffect,useRef } from "react";
import {useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Col, Row } from "react-bootstrap";
import { useAuth } from "src/hooks/useAuth";
import { use100Ms } from "src/hooks/use100Ms";
import Loading from "src/components/Loading";
import { FaStar } from "react-icons/fa";
import {
  scheduleInterviewDetailAction,
  saveInterviewDetailAction,
} from "src/store/apps/recruitment";
import { AppDispatch } from "src/store";
import Button from 'src/components/common/Button'
import "./style.css";
import Heading from 'src/components/common/Heading';
import { GoPlus } from "react-icons/go";

const InterviewAttendeeNotesView = () => {
    const { user } = useAuth();
  const { joinCall} = use100Ms();
  const store = useSelector((state: any) => state.recruitment);
  const dispatch = useDispatch<AppDispatch>();
  const params = useParams();
  const interviewInfo =
    store && store?.scheduleInterviewDetail
      ? store?.scheduleInterviewDetail
      : null;
  const [toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup] =
    useState(false);
  const [isCurrentUserHostOfTheMeeting, setIsCurrentUserHostOfTheMeeting] =
    useState(false);
  const [rating, setRating] = useState(0);
  const [ratingNotes, setRatingNotes] = useState("");
  const [interviewRatingToggle, setInterviewRatingToggle] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const notesTextareaRef = useRef(null);

  useEffect(() => {
    dispatch(scheduleInterviewDetailAction(params?.id));
    return () => {
      dispatch(saveInterviewDetailAction(null));
    };
  }, []);

  useEffect(() => {
    const isCurrentUserIsHostOfTheMeeting =
      store?.scheduleInterviewDetail?.data?.hosts?.filter(
        (host) => host?._id === user?._id
      );
    if (isCurrentUserIsHostOfTheMeeting?.length > 0) {
      if (store?.scheduleInterviewDetail?.data?.meetingStatus !== "ended") {
        setIsCurrentUserHostOfTheMeeting(true);
      }
      if (
        store?.scheduleInterviewDetail?.data?.rating?.rate !== 0 ||
        store?.scheduleInterviewDetail?.data?.rating?.note !== ""
      ) {
        setInterviewRatingToggle(true);
        setRating(store?.scheduleInterviewDetail?.data?.rating?.rate);
        setRatingNotes(store?.scheduleInterviewDetail?.data?.rating?.note);
      }
    } else {
      setIsCurrentUserHostOfTheMeeting(false);
    }
  }, [store?.scheduleInterviewDetail]);

  useEffect(() => {
    if (store?.scheduleInterviewToken) {
      joinCall(
        user?.firstName + " " + user?.lastName,
        store?.scheduleInterviewToken,
        {},
        true // Enable video for interviews
      );
    }
  }, [store?.scheduleInterviewToken]);
  const toggleNotesVisibility = () => {
    setShowNotes(!showNotes);
  
    // Scroll into view when showing the notes textarea
    if (!showNotes && notesTextareaRef.current) {
        notesTextareaRef.current.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }
  };

  return (
    <Loading
      loaded={store.status === "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <div className="fixedTheHeightOfTheComponent">
        <Row className="mb-5">
          <Col md={12}>
            <Heading label="Interview Preview" variant="heading1" />
          </Col>
          {/* <Col md={4}>
            <WorkspaceParticipants />
          </Col> */}
        </Row>
        <Col md={12} className="mt-3 mb-2">
          <Col md={12}>
            <div className="interviewnotesAlign">
              {[...Array(5)].map((_, index) => (
                <FaStar
                  key={index}
                  onClick={() => setRating(index + 1)}
                  color={index < rating ? "gold" : "gray"}
                  size={24}
                  style={{ cursor: "pointer" }}
                />
              ))}
            </div>
          </Col>
        </Col>
        <div className="interviewspace_main_wrapper">
          <div className="interviewer_question_section">
            <Row>
              <Col md={12}>
                <Heading label="Interview" variant="heading3" />
                <video
                  width="528"
                  height="313"
                  controls
                  src="path/to/recorded_video.mp4" // Replace with your video source
                />
              </Col>
              <Col md={12} className="mt-3">
                <div className="interviewnotesAlign">
                  <p className="f24 graphik-medium">Notes</p>
                  <Button
                    type="button"
                    icon={<GoPlus />}
                    iconLocation="before"
                    label={showNotes ? "Hide Notes" : "add notes"}
                    onClick={toggleNotesVisibility}
                    customClasses="addNotesButton"
                    variant="white"
                  />
                </div>
              </Col>

              <Col md={12} xl={10} className="mt-3">
                <Col md={12}>
                  <div className="interviewnotesAlign">
                    <p className="f20 graphik-reg">Notes</p>
                    <div className="rating">
                      {[...Array(5)].map((_, index) => (
                        <FaStar
                          key={index}
                          onClick={() => setRating(index + 1)}
                          color={index < rating ? "gold" : "gray"}
                          size={24}
                          style={{ cursor: "pointer" }}
                        />
                      ))}
                    </div>
                  </div>
                </Col>
                <Col md={12}>
                  <p className="f20 graphik-reg mt-2 c-gray">
                    Benjamin’s notes Lorem ipsum dolor sit amet, consectetur
                    adipiscing elit, sed do eiusmod tempor incididunt ut labore
                    et dolore magna aliqua. Ut enim ad minim veniam. Cherry’s
                    notes 'quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in
                    reprehenderit in voluptate velit esse cillum dolore eu
                    fugiat nulla pariatur.
                  </p>
                </Col>
              </Col>
              <Col md={12} xl={10} className="mt-3">
                <Col md={12}>
                  <div className="interviewnotesAlign">
                    <p className="f20 graphik-reg">Notes</p>
                    <div className="rating">
                      {[...Array(5)].map((_, index) => (
                        <FaStar
                          key={index}
                          onClick={() => setRating(index + 1)}
                          color={index < rating ? "gold" : "gray"}
                          size={24}
                          style={{ cursor: "pointer" }}
                        />
                      ))}
                    </div>
                  </div>
                </Col>
                <Col md={12}>
                  <p className="f20 graphik-reg mt-2 c-gray">
                    Benjamin’s notes Lorem ipsum dolor sit amet, consectetur
                    adipiscing elit, sed do eiusmod tempor incididunt ut labore
                    et dolore magna aliqua. Ut enim ad minim veniam. Cherry’s
                    notes 'quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in
                    reprehenderit in voluptate velit esse cillum dolore eu
                    fugiat nulla pariatur.
                  </p>
                </Col>
              </Col>
              <Col md={12} xl={10} className="mt-3">
                <Col md={12}>
                  <div className="interviewnotesAlign">
                    <p className="f20 graphik-reg">Notes</p>
                    <div className="rating">
                      {[...Array(5)].map((_, index) => (
                        <FaStar
                          key={index}
                          onClick={() => setRating(index + 1)}
                          color={index < rating ? "gold" : "gray"}
                          size={24}
                          style={{ cursor: "pointer" }}
                        />
                      ))}
                    </div>
                  </div>
                </Col>
                <Col md={12}>
                  <p className="f20 graphik-reg mt-2 c-gray">
                    Benjamin’s notes Lorem ipsum dolor sit amet, consectetur
                    adipiscing elit, sed do eiusmod tempor incididunt ut labore
                    et dolore magna aliqua. Ut enim ad minim veniam. Cherry’s
                    notes 'quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in
                    reprehenderit in voluptate velit esse cillum dolore eu
                    fugiat nulla pariatur.
                  </p>
                </Col>
              </Col>
              <Col md={12} xl={10}>
                <div ref={notesTextareaRef}  className="interviewTextArea mt-3">
                  {showNotes  && (
                    <>
                      <p className="f20 graphik-reg mb-1">
                        Notes
                      </p>
                      <div style={{ position: "relative" }}>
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
                        <Button
                          type="button"
                          label="save"
                          customClasses="saveButtonForNotes"
                          variant="white"
                        />
                      </div>
                    </>
                  )}
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </div>
    </Loading>
  );
};

export default InterviewAttendeeNotesView;
