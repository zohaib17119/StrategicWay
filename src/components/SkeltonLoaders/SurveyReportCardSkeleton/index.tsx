import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss";

function PageSkeletonLoader({ qty = 8 }) {
  return (
    <div className='row gy-1'>
      {[...Array(qty)].map((el, i) => {
        return (
          <div key={i} className={`col-md-6 my-3 px-3 ${Styles.surveyBox}`}>
            <div className="row">
              <div className="col-md-10">
                <Skeleton width="70%" height={15} count={1} />
              </div>
            </div>
            <div className="row">
              <div className="col-md-9">
                <Skeleton width="30%" height={30} count={1} />
              </div>
            </div>
            <div className="row">
              <div className="col-md-9">
                <Skeleton width="50%" height={15} count={1} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  );
}

export default PageSkeletonLoader;