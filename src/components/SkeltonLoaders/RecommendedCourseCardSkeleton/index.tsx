import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss";

function RecommendedCourseCardSkeleton() {
  return (
    <div className={Styles.recommendedCourseCard}>
      <div className={Styles.cardHeader}>
        <Skeleton width={80} height={20} className={Styles.categoryBadge} />
      </div>
      <div className={Styles.courseContent}>
        <Skeleton height={24} width="90%" className={Styles.courseTitle} />
        <div className={Styles.instructorInfo}>
          <Skeleton circle={true} width={36} height={36} className={Styles.instructorAvatar} />
          <div className={Styles.instructorDetails}>
            <Skeleton width={100} height={14} />
            <Skeleton width={60} height={12} style={{ marginTop: 2 }} />
          </div>
        </div>
        <div className={Styles.courseStats}>
          <div className={Styles.stat}>
            <Skeleton width={80} height={13} />
          </div>
          <div className={Styles.stat}>
            <Skeleton width={80} height={13} />
          </div>
        </div>
        <Skeleton height={44} width="100%" className={Styles.viewButton} />
      </div>
    </div>
  );
}

export default RecommendedCourseCardSkeleton;

