import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss";

function TutorSessionCardSkeleton() {
  return (
    <div className={Styles.tutorSessionCard}>
      <div className={Styles.sessionHeader}>
        <Skeleton width={80} height={20} className={Styles.statusBadge} />
        <Skeleton width={20} height={20} circle />
      </div>
      <Skeleton height={22} width="85%" className={Styles.sessionTitle} />
      <div className={Styles.sessionInfo}>
        <Skeleton width={120} height={13} />
      </div>
      <div className={Styles.sessionDuration}>
        <Skeleton width={100} height={13} />
      </div>
    </div>
  );
}

export default TutorSessionCardSkeleton;

