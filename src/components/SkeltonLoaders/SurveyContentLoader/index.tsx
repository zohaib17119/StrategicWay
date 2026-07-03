import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function PageSkeletonLoader({ qty = 8 }) {
  return (
    <div className='row gy-1'>
      {[...Array(qty)].map((el, i) => {
        return (
          <div key={i} className="col-md-6 my-3 px-3">
            <div className="row">
              <div className="col-md-10">
                <Skeleton width="60%" height={40} count={1} />
              </div>
              <div className="col-md-2 ">
              <Skeleton width="100%" height={25} count={1} />
              </div>
            </div>
            <div className="row">
              <div className="col-md-9">
                <Skeleton width="90%" height={30} count={1} />
              </div>
              <div className="col-md-3">
                <Skeleton width="100%" height={30} count={1} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  );
}

export default PageSkeletonLoader;