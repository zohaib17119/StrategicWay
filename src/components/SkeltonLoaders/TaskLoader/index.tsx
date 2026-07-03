import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function TaskSkeletonLoader() {
  return (
    <div className='row' style={{ margin: "0px" }}>
      {[...Array(6)].map((el, i) => {
        return (
          <div key={i} className="col-md-12 p-0">
            <div className="row "  style={{ margin: "0px" }}>
              <div className="col-md-9 p-0">
                <Skeleton width="50%" height={20} count={1} />
                <Skeleton width="80%" height={20} count={1} />
              </div>
              <div className="col-md-3 p-0">
                <Skeleton width="100%" height={20} count={1} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  );
}

export default TaskSkeletonLoader;