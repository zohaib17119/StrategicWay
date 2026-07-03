import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss";

function CourseProgressCardSkeleton() {
  return (
    <div className={Styles.courseProgressCard}>
      <div className={Styles.thumbnailWrapper}>
        <Skeleton height={200} width="100%" />
        <div className={Styles.completionBadge}>
          <Skeleton width={60} height={18} />
        </div>
      </div>
      <div className={Styles.courseDetails}>
        <div className={Styles.courseInfo}>
          <Skeleton width={80} height={16} className={Styles.courseLabel} />
          <Skeleton height={27} width="90%" className={Styles.courseTitle} />
        </div>
        <div className={Styles.instructorInfo}>
          <Skeleton circle={true} width={32} height={32} className={Styles.instructorAvatar} />
          <div>
            <Skeleton width={100} height={14} />
            <Skeleton width={60} height={12} style={{ marginTop: 4 }} />
          </div>
        </div>
        <div className={Styles.progressBarWrapper}>
          <Skeleton height={6} width="100%" className={Styles.progressBar} />
        </div>
        <div className={Styles.lessonProgress}>
          <Skeleton width={120} height={13} />
          <Skeleton width={80} height={13} />
        </div>
        <Skeleton height={44} width="100%" className={Styles.continueButton} />
      </div>
    </div>
  );
}

export default CourseProgressCardSkeleton;

