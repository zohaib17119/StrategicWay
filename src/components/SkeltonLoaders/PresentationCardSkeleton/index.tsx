import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss";

const PresentationCardSkeleton = () => {
  return (
    <div className={`row gy-2 my-2 ${Styles.PresentationCard}`}>
      {[...Array(9)].map((_, i) => (
        <div key={i} className="col-md-4">
          <Skeleton height={220} containerClassName={Styles.imageSkeleton} />
          <div className="py-2">
            <div className="d-flex justify-content-between align-items-center">
              <Skeleton
                width="70%"
                height={18}
                containerClassName={Styles.headingSkeleton}
              />
              <Skeleton circle width={24} height={24} />
            </div>
            <Skeleton
              width="80%"
              height={12}
              className="mt-2"
              containerClassName={Styles.descSkeleton}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default PresentationCardSkeleton;
