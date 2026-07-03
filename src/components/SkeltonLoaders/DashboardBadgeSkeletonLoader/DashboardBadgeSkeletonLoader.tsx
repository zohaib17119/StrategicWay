import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss";

const DashboardBadgeSkeletonLoader = ({ count = 1 }) => {
  return (
    <>
      {Array(count).fill(0).map((_, idx) => (
        <div key={idx} className={Styles.CountCardMainWrapper}>
          <div className={Styles.CountCardMain}>
            <div>
              <Skeleton circle={true} width={60} height={60} className={Styles.skeletonLogo} />
            </div>
            <div>
              <Skeleton width={100} height={20} />
              <Skeleton width={100} height={15} />
            </div>
          </div>
        </div>
      ))}
    </>

  );
};

export default DashboardBadgeSkeletonLoader;
