import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function PageSkeletonLoader({ qty = 4 }) {
  return (
    <div className='row gy-1'>
      {[...Array(qty)].map((el, i) => {
        return (
          <div key={i} className="col-md-6">
            <div className="row ">
              <div className="col-md-10">
                <Skeleton width="16%" height={20} count={1} />
              </div>
              <div className="col-md-2">
              </div>
            </div>
            <div className="row">
              <div className="col-md-8">
                <Skeleton width="60%" height={30} count={1} />

              </div>
              <div className="col-md-4">
                <Skeleton width="100%" height={45} count={1} />
              </div>
            </div>
            <div className="row">
              <div className="col-md-8">
                <Skeleton width="70%" height={70} count={1} />
              </div>
              <div className="col-md-4">
                <Skeleton width="32%" height={20} count={1} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  );
}

export default PageSkeletonLoader;