import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function ModuleCardsSkeletonLoader() {
  return (
    <div className='row gy-4 mb-4'>

      {/* Module Cards Grid */}
      <div className="col-md-12">
        <div className="row gy-4">
          {/* Dynamic Addons Skeletons */}
          {[...Array(6)].map((_, i) => (
            <div key={i} className="col-md-6">
              <div className="row">
                <div className="col-md-9">
                  <Skeleton width="70%" height={30} />
                </div>
                <div className="col-md-2">
                  <Skeleton circle width={24} height={24} />
                </div>
              </div>
              <div className="row mt-2">
                <div className="col-md-12">
                  <Skeleton width="80%" height={80} count={1} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ModuleCardsSkeletonLoader;