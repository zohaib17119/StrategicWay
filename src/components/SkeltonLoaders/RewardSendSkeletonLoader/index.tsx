import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function RewardSendSkeletonLoader() {
  return (
    <>
      <div className="my-4">
        <div className="w-100">
          <Skeleton height={1} />
        </div>
        <div className="mt-3 d-flex gap-3 align-items-center">
          <div className="w-100 d-flex justify-content-between align-items-center">
            <div className="w-25">
              <Skeleton height={30} />
            </div>
            <div className="d-flex gap-3 align-items-center">
              <div className="d-flex gap-2 mt-2">
                <Skeleton circle={true} height={15} width={15} />
                <Skeleton height={15} width={60} />
              </div>
              <div className="d-flex gap-2 mt-2">
                <Skeleton circle={true} height={15} width={15} />
                <Skeleton height={15} width={60} />
              </div>
              <div>
                <Skeleton circle={true} height={25} width={25} />
              </div>
            </div>
          </div>
        </div>
        <div className="d-flex mt-4 gap-3 justify-content-between">
          <div className="w-50">
            <Skeleton height={15} width={150} />
            <Skeleton height={40} />
          </div>
          <div className="w-50">
            <Skeleton height={15} width={150} />
            <Skeleton height={40} />
          </div>
        </div>
        <div className="d-flex mt-3 gap-3 justify-content-between">
          <div className="w-100">
            <Skeleton height={15} width={150} />
            <Skeleton height={40} />
          </div>
        </div>
        <div className="w-100 mt-3 d-flex justify-content-end">
          <div className="rounded-5 overflow-hidden">
            <Skeleton className="rounded-pill" height={35} width={150} />
          </div>
        </div>
        <div className="mt-2 w-100">
          <Skeleton height={1} />
        </div>
      </div>
    </>
  );
}

export default RewardSendSkeletonLoader;
