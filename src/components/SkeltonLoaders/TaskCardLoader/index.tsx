import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function TaskSkeletonLoader() {
  return (
    <div className='row p-0 m-0'>
      {[...Array(10)].map((el, i) => {
        return (
          <div key={i} className="col-md-12  p-0 m-0">
            <div className="row  p-0 m-0">
              <div className="col-md-10 p-0 m-0">
                <Skeleton width="40%" height={20} count={1} />
              </div>
              <div className="col-md-2 p-0 m-0">
              </div>
            </div>
            <div className="row p-0 m-0">
              <div className="col-md-8 p-0 m-0">
                <Skeleton width="60%" height={30} count={1} />

              </div>
              <div className="col-md-4 p-0 m-0">
                <Skeleton width="100%" height={45} count={1} />
              </div>
            </div>
            <div className="row p-0 m-0">
              <div className="col-md-8 p-0 m-0">
                <Skeleton width="70%" height={70} count={1} />
              </div>
              <div className="col-md-4 p-0 m-0">
                <Skeleton width="15%" containerClassName="d-flex justify-content-end" circle className="m-1" height={50} count={2} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  );
}

export default TaskSkeletonLoader;