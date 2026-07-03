import { memo } from "react";
import { Row, Col } from "react-bootstrap";
import { HiOutlineUser } from "react-icons/hi";
import { AiOutlineDislike, AiOutlineLike } from "react-icons/ai";
import Styles from "./styles.module.scss";

type TitleAndShareProps = {
  lessonTitle?: string;
  postedOn?: string;
  viewerCount?: number;
  liked?: boolean;
  disliked?: boolean;
  likesCount?: number;
  dislikesCount?: number;
  userExpression?: "LIKE" | "DISLIKE" | null;
  onLike?: () => void;
  onDislike?: () => void;
  disableReactions?: boolean;
};

const TitleAndShare = ({
  lessonTitle,
  postedOn,
  viewerCount,
  liked,
  disliked,
  likesCount,
  dislikesCount,
  userExpression,
  onLike,
  onDislike,
  disableReactions = false,
}: TitleAndShareProps) => {
  const likeSelected = liked === true || userExpression === "LIKE";
  const dislikeSelected = disliked === true || userExpression === "DISLIKE";

  return (
    <Row className="mt-2">
      <Col md={7} className="pe-0">
        <div className={Styles.CourseHeading}>LESSON</div>
        <div className={Styles.CourseName}>{lessonTitle || "Lesson"}</div>
        <div className={Styles.CoursePostDate}>
          {postedOn ? `Posted on ${postedOn}` : "Posted date unavailable"}
        </div>
      </Col>

      <Col md={5} className="pe-0">
        <div className={`${Styles.ShareMainWrapper} d-flex align-items-center gap-2 justify-content-end text-right`}>
          <div className={Styles.CourseViewsShares}>
            <div>
              <HiOutlineUser className="f26" />
            </div>
            <div className={Styles.CourseViewsSharesCount}>
              {typeof viewerCount === "number" ? `${viewerCount} Viewers` : "Viewers"}
            </div>
          </div>

          <button
            type="button"
            className={Styles.CourseViewsShares}
            onClick={onLike}
            aria-pressed={likeSelected}
            aria-label="Like lesson"
            disabled={disableReactions}
          >
            <div>
              <AiOutlineLike className={`f26 ${likeSelected ? "c-primary" : ""}`} />
            </div>
            {typeof likesCount === "number" ? <div>{likesCount}</div> : null}
          </button>

          <button
            type="button"
            className={Styles.CourseViewsShares}
            onClick={onDislike}
            aria-pressed={dislikeSelected}
            aria-label="Dislike lesson"
            disabled={disableReactions}
          >
            <div>
              <AiOutlineDislike className={`f26 ${dislikeSelected ? "c-primary" : ""}`} />
            </div>
            {typeof dislikesCount === "number" ? <div>{dislikesCount}</div> : null}
          </button>
        </div>
      </Col>
    </Row>
  );
};

export default memo(TitleAndShare);
