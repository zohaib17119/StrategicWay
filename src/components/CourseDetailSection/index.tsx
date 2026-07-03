import { useState, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import { HiOutlineDocumentSearch, HiOutlineUser } from "react-icons/hi";
import { AiOutlineDislike, AiOutlineLike } from "react-icons/ai";
import Styles from "./styles.module.scss";
import { BiEdit } from "react-icons/bi";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import QuillEditorComponent from "../QuillEditorComponent";
import Button from "../common/Button";
import { useAuth } from "src/hooks/useAuth";

// Types

type Expression = "LIKE" | "DISLIKE" | null;

type Notes = {
  _id: string;
  content: string;
  createdBy: string;
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

type Lesson = {
  _id: string;
  title: string;
  description: string;
  viewCount?: number;
  likeCount?: number;
  dislikeCount?: number;
  isLiked?: boolean;
  isDisliked?: boolean;
  videoUrl?: string;
  notes?: Notes[];
};

type Course = {
  _id: string;
  title: string;
  thumbnail: string;
  description: string;
  createdAt?: string;
  lessons?: Lesson[];
};

type Props = {
  course: Course | null | undefined;
  lessonIndex: number;
  AddLessonExpression: (args: {
    lessonId: string;
    courseId: string;
    expression: "LIKE" | "DISLIKE";
  }) => Promise<any>;
  CreateNotes: (args: { lessonId: string; content: string }) => Promise<any>;
  nextHandler: () => void;
  previousHandler: () => void;
};

const CourseDetailSection = ({
  course,
  lessonIndex,
  AddLessonExpression,
  CreateNotes,
  nextHandler,
  previousHandler,
}: Props) => {
  const lesson = course?.lessons?.[lessonIndex];
  const { user, permission } = useAuth();

  // Nothing to show
  if (!course || !lesson) return null;

  // Local optimistic state
  const [userExpression, setUserExpression] = useState<Expression>(null);
  const [likes, setLikes] = useState<number>(0);
  const [dislikes, setDislikes] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [MyNotes, setMyNotes] = useState("");
  const [NotesLoading, setNotesLoading] = useState(false);
  const [notesSaved, setNotesSaved] = useState(false);

  // Sync local state whenever lesson changes
  useEffect(() => {
    if (!lesson?._id) return;

    const nextExpression: Expression = lesson.isLiked
      ? "LIKE"
      : lesson.isDisliked
        ? "DISLIKE"
        : null;

    setUserExpression(nextExpression);
    setLikes(lesson.likeCount ?? 0);
    setDislikes(lesson.dislikeCount ?? 0);
  }, [
    lesson?._id,
    lesson?.isLiked,
    lesson?.isDisliked,
    lesson?.likeCount,
    lesson?.dislikeCount,
  ]);

  // Load/update user's notes for the active lesson
  useEffect(() => {
    if (!lesson?._id || !user?._id) return;
    
    // Find the note created by current user that is not deleted
    const mynotes = lesson?.notes?.find(
      (note) => note?.createdBy === user?._id && !note?.isDeleted
    )?.content || "";
    
    setMyNotes(mynotes);
    setNotesSaved(false);
  }, [lesson?._id, lesson?.notes, user?._id]);

  // Core state transition logic (optimistic, independent of server)
  const applyExpressionLocally = (next: Exclude<Expression, null>) => {
    if (userExpression === next) {
      // No-op: already in desired state
      return { revert: () => { } };
    }

    const prev = userExpression;

    if (next === "LIKE") {
      setLikes((v) => v + 1);
      if (prev === "DISLIKE") setDislikes((v) => Math.max(0, v - 1));
      setUserExpression("LIKE");

      return {
        revert: () => {
          setUserExpression(prev);
          setLikes((v) => Math.max(0, v - 1));
          if (prev === "DISLIKE") setDislikes((v) => v + 1);
        },
      };
    }

    if (next === "DISLIKE") {
      setDislikes((v) => v + 1);
      if (prev === "LIKE") setLikes((v) => Math.max(0, v - 1));
      setUserExpression("DISLIKE");

      return {
        revert: () => {
          setUserExpression(prev);
          setDislikes((v) => Math.max(0, v - 1));
          if (prev === "LIKE") setLikes((v) => v + 1);
        },
      };
    }

    return { revert: () => { } };
  };

  const onClickExpression = async (next: "LIKE" | "DISLIKE") => {
    if (isSubmitting) return;
    if (userExpression === next) return; // no toggle-off on second click

    const { revert } = applyExpressionLocally(next);

    try {
      setIsSubmitting(true);
      await AddLessonExpression({
        lessonId: lesson._id,
        courseId: course._id,
        expression: next,
      });
    } catch (e) {
      // Roll back optimistic updates on error
      revert();
      // Optionally show a toast here
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitNotes = async () => {
    if (!MyNotes.trim()) return;
    setNotesLoading(true);
    try {
      await CreateNotes({ lessonId: lesson?._id, content: MyNotes });
      setNotesSaved(true);
      setTimeout(() => setNotesSaved(false), 3000);
    } catch (error) {
      console.error("Failed to save notes:", error);
      // Optionally show a toast here
    } finally {
      setNotesLoading(false);
    }
  };

  const postedDate =
    (course.createdAt && course.createdAt.includes("T")
      ? course.createdAt.split("T")[0]
      : course.createdAt) || "mm/dd/yyyy";

  const hasPreviousLesson = lessonIndex > 0;
  const totalLessons = course?.lessons?.length || 0;
  const hasNextLesson = lessonIndex < totalLessons - 1;

  return (
    <div key={lesson._id}>
      <Row className="mt-2">
        <Col md={7}>
          <div className={Styles.CourseHeading}>LESSON</div>
          <div className={Styles.CourseName}>{lesson.title}</div>
          <div className={Styles.CoursePostDate}>Posted on {postedDate}</div>
        </Col>

        <Col md={5}>
          <div className="d-flex align-items-center gap-2 justify-content-end text-right">
            <div className={Styles.CourseViewsShares}>
              <div>
                <HiOutlineUser className="f26" />
              </div>
              <div className={Styles.CourseViewsSharesCount}>{lesson.viewCount ?? 0} Viewers</div>
            </div>

            <button
              type="button"
              className={Styles.CourseViewsShares}
              disabled={isSubmitting || userExpression === "LIKE"}
              onClick={() => permission["learningAdmin"] ? null : onClickExpression("LIKE")}
              aria-pressed={userExpression === "LIKE"}
              aria-label="Like lesson"
              title={userExpression === "LIKE" ? "You liked this" : "Like"}
              style={{ cursor: isSubmitting || userExpression === "LIKE" ? "not-allowed" : "pointer", }}
            >
              <div>
                <AiOutlineLike className={`f26 ${userExpression === "LIKE" ? "c-primary" : ""}`} />
              </div>
              <div>{likes}</div>
            </button>

            <button
              type="button"
              className={Styles.CourseViewsShares}
              disabled={isSubmitting || userExpression === "DISLIKE"}
              onClick={() => permission["learningAdmin"] ? null : onClickExpression("DISLIKE")}
              aria-pressed={userExpression === "DISLIKE"}
              aria-label="Dislike lesson"
              title={userExpression === "DISLIKE" ? "You disliked this" : "Dislike"}
              style={{ cursor: isSubmitting || userExpression === "DISLIKE" ? "not-allowed" : "pointer", }}
            >
              <div>
                <AiOutlineDislike className={`f26 ${userExpression === "DISLIKE" ? "c-primary" : ""}`} />
              </div>
              <div>{dislikes}</div>
            </button>
          </div>
        </Col>
      </Row>

      <div>
        <div className="tabsMainUser avatar">
          <ul className="nav menu nav-pills m-0 mb-3" id="pills-tab" role="tablist">
            <li className="nav-item" role="presentation">
              <button
                className="nav-link active m-0"
                id="pills-overview-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-overview"
                type="button"
                role="tab"
                aria-controls="pills-overview"
                aria-selected="true"
              >
                <HiOutlineDocumentSearch /> Overview
              </button>
            </li>
            {permission["learningAdmin"] ? null :
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link m-0"
                  id="pills-myNotes-tab"
                  data-bs-toggle="pill"
                  data-bs-target="#pills-myNotes"
                  type="button"
                  role="tab"
                  aria-controls="pills-myNotes"
                  aria-selected="false"
                >
                  <BiEdit /> My Notes
                </button>
              </li>
            }

          </ul>

          <div className="tab-content" id="pills-tabContent">
            <div
              className="tab-pane fade show active"
              id="pills-overview"
              role="tabpanel"
              aria-labelledby="pills-overview-tab"
            >
              <div>
                <Row className={Styles.learningCreatTxt}>
                  <Col md={7}>
                    <div>
                      <div className={Styles.DescriptionHeading}>Course Description</div>
                      <div className={Styles.CourseDescription}>{course?.description}</div>
                      <div className={Styles.CourseDetailHeading}>Lesson Detail:</div>
                      <div className={Styles.CourseDescription}>{lesson?.description}</div>
                    </div>
                  </Col>
                  <Col md={5}>
                    <div>
                      <div className={Styles.CourseNextButtonMainWrapper}>
                        {hasPreviousLesson ? <div onClick={() => hasPreviousLesson && previousHandler()}><FaArrowLeft /> </div> : <span />}
                        <div>{hasNextLesson ? <>Next: Lesson {lessonIndex + 1} of {totalLessons}</> : <>You're on the last lesson</>}</div>
                        {hasNextLesson ? <div onClick={() => hasNextLesson && nextHandler()} ><FaArrowRight /></div> : <span />}
                      </div>
                      <div>
                        <div className={Styles.NextLessonImage}>
                          <video src={lesson?.videoUrl} muted playsInline />
                        </div>
                        <div className={Styles.CourseNextPartHeading}>
                          {hasNextLesson ? `Next Lesson: ${course?.lessons?.[lessonIndex + 1]?.title}` : "No more lessons left"}
                        </div>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
            {permission["learningAdmin"] ? null :
              <div
                className="tab-pane fade"
                id="pills-myNotes"
                role="tabpanel"
                aria-labelledby="pills-myNotes-tab"
              >
                <QuillEditorComponent value={MyNotes} setValue={setMyNotes} placeholder="Notes Value" />
                <div className="text-right mt-2 d-flex align-items-center justify-content-end gap-2">
                  {notesSaved && (
                    <span style={{ color: "green", fontSize: "14px" }}>
                      ✓ Notes saved successfully
                    </span>
                  )}
                  <Button
                    label="Save Notes"
                    onClick={submitNotes}
                    isLoading={NotesLoading}
                    disabled={NotesLoading || !MyNotes.trim()}
                  />
                </div>
              </div>
            }

          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailSection;