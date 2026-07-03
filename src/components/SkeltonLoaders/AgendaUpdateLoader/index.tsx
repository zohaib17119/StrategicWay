import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function AgendaUpdateSkeletonLoader() {
  return (
    <>
      <div className='mt-3 mb-3' style={{ width: "100%" }}>
        <Skeleton height={450} count={1} borderRadius={20} />
      </div>
    </>
  );
}

export default AgendaUpdateSkeletonLoader;