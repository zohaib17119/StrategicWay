import { useState, useMemo, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import { HiOutlineUser } from "react-icons/hi";
import { AiOutlineDislike, AiOutlineLike } from "react-icons/ai";
import Styles from "./styles.module.scss";

type Expression = "LIKE" | "DISLIKE" | null;

type Lesson = {
  _id: string;
  title: string;
  viewCount?: number;
  likeCount?: number;
  dislikeCount?: number;
  isLiked?: boolean;
  isDisliked?: boolean;
  thumbnail?: string;
};

type Course = {
  _id: string;
  title: string;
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
  lessonOverrides?: Record<string, { views?: number }>;
};

const TitleAndShare = ({ course, lessonIndex, AddLessonExpression, lessonOverrides }: Props) => {
  const lesson = course?.lessons?.[lessonIndex];

  // Nothing to show
  if (!course || !lesson) return null;

  // Derive initial user expression once from server flags
  const initialExpression: Expression = useMemo(() => {
    if (lesson.isLiked) return "LIKE";
    if (lesson.isDisliked) return "DISLIKE";
    return null;
  }, [lesson._id, lesson.isLiked, lesson.isDisliked]);

  // Local optimistic state
  const [userExpression, setUserExpression] = useState<Expression>(initialExpression);
  const [likes, setLikes] = useState<number>(lesson.likeCount ?? 0);
  const [dislikes, setDislikes] = useState<number>(lesson.dislikeCount ?? 0);
  const overrideViews = lessonOverrides?.[lesson._id]?.views;
  const [views, setViews] = useState<number>(overrideViews ?? lesson.viewCount ?? 0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setUserExpression(initialExpression);
    setLikes(lesson.likeCount ?? 0);
    setDislikes(lesson.dislikeCount ?? 0);
    setViews(overrideViews ?? lesson.viewCount ?? 0);
  }, [initialExpression, lesson._id, lesson.likeCount, lesson.dislikeCount, lesson.viewCount, overrideViews]);

  // Core state transition logic (no server knowledge needed)
  const applyExpressionLocally = (next: Exclude<Expression, null>) => {
    if (userExpression === next) {
      // No-op: already in desired state
      return { revert: () => {} };
    }

    // Compute diffs based on the *current* local state
    if (next === "LIKE") {
      setLikes((v) => v + (userExpression === "DISLIKE" ? 1 : 1));      // +1 like
      if (userExpression === "DISLIKE") setDislikes((v) => Math.max(0, v - 1)); // -1 dislike if switching
      setUserExpression("LIKE");

      // Return a revert function in case API fails
      return {
        revert: () => {
          setUserExpression(userExpression);
          setLikes((v) => Math.max(0, v - 1));
          if (userExpression === "DISLIKE") setDislikes((v) => v + 1);
        },
      };
    }

    if (next === "DISLIKE") {
      setDislikes((v) => v + (userExpression === "LIKE" ? 1 : 1));       // +1 dislike
      if (userExpression === "LIKE") setLikes((v) => Math.max(0, v - 1));     // -1 like if switching
      setUserExpression("DISLIKE");

      return {
        revert: () => {
          setUserExpression(userExpression);
          setDislikes((v) => Math.max(0, v - 1));
          if (userExpression === "LIKE") setLikes((v) => v + 1);
        },
      };
    }

    return { revert: () => {} };
  };

  const onClickExpression = async (next: "LIKE" | "DISLIKE") => {
    if (isSubmitting) return;
    if (userExpression === next) return; // keep simple: no "unreact" on second click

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
      // (Optional) surface an error toast here if you have one
    } finally {
      setIsSubmitting(false);
    }
  };

  const postedDate =
    (course.createdAt && course.createdAt.includes("T")
      ? course.createdAt.split("T")[0]
      : course.createdAt) || "mm/dd/yyyy";

  return (
    <Row className="mt-2">
      <Col md={7}>
        <div className={Styles.CourseHeading}>LESSON</div>
        <div className={Styles.CourseName}>{lesson.title}</div>
        <div className={Styles.CoursePostDate}>Posted on {postedDate}</div>
      </Col>

      <Col md={5}>
        <div className={`${Styles.ShareMainWrapper} d-flex align-items-center gap-2 justify-content-end text-right`}>
          <div className={Styles.CourseViewsShares}>
            <div>
              <HiOutlineUser className="f26" />
            </div>
            <div className={Styles.CourseViewsSharesCount}>{views} Viewers</div>
          </div>

          <button
            type="button"
            className={Styles.CourseViewsShares}
            disabled={isSubmitting || userExpression === "LIKE"}
            onClick={() => onClickExpression("LIKE")}
            aria-pressed={userExpression === "LIKE"}
            aria-label="Like lesson"
            title={userExpression === "LIKE" ? "You liked this" : "Like"}
            style={{ cursor: isSubmitting || userExpression === "LIKE" ? "not-allowed" : "pointer" }}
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
            onClick={() => onClickExpression("DISLIKE")}
            aria-pressed={userExpression === "DISLIKE"}
            aria-label="Dislike lesson"
            title={userExpression === "DISLIKE" ? "You disliked this" : "Dislike"}
            style={{ cursor: isSubmitting || userExpression === "DISLIKE" ? "not-allowed" : "pointer" }}
          >
            <div>
              <AiOutlineDislike className={`f26 ${userExpression === "DISLIKE" ? "c-primary" : ""}`} />
            </div>
            <div>{dislikes}</div>
          </button>

          {/* If you later add share:
          <div className={Styles.CourseViewsShares}>
            <div><HiOutlineShare className="f26" /></div>
            <div>Share</div>
          </div>
          */}
        </div>
      </Col>
    </Row>
  );
};

export default TitleAndShare;
