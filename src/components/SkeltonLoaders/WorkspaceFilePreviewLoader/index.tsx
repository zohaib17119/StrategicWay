import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function PageSkeletonLoader() {
  return (
    <>
      <div className="row">
        <div className='col-md-2'>
          <Skeleton height={80} width="100%" count={1} />
        </div>
        <div className='col-md-5'>
          <Skeleton height={20} width="60%" count={1} />
          <Skeleton height={20} width="80%" count={1} />
          <Skeleton height={20} width="70%" count={1} />
        </div>
        <div className='col-md-5'>
        </div>
      </div>

      <div className="row mt-3">
        <div className="col-6">
          <Skeleton height={25} width="30%" borderRadius={20} count={1} />
        </div>
        <div className="col-6 text-end">
          <Skeleton height={25} width="30%" borderRadius={20} count={1} />
        </div>
      </div>

      <div className="row mt-3">
        <div>
          <Skeleton height={500} width="100%" borderRadius={20} count={1} />
        </div>
      </div>
    </>
  );
}

export default PageSkeletonLoader;