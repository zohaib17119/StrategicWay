import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function PageSkeletonLoader() {
  return (
    <>
      <div className='mt-3 mb-3 '>
        <Skeleton height={20} width={200} count={1} />
      </div>
      <div className='mt-3 mb-3 '>
        <Skeleton height={20} width={900} count={1} />
      </div>
      <div className='mt-3 mb-3 '>
        <Skeleton height={50} width={300} count={1} />
      </div>
      <div className='mt-3 mb-3 '>
        <Skeleton height={20} width={200} count={4} />
      </div>
      <div className='mt-3 mb-3 '>
        <Skeleton height={30} width={500} count={1} />
      </div>
      <div className=''>
        <Skeleton height={2} count={1} />
      </div>
      <div className='mt-3 w-100'>
        <Skeleton height={100} className="mb-3" count={3} />
      </div>
    </>
  );
}

export default PageSkeletonLoader;