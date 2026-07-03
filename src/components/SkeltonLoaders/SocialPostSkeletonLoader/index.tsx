import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function SocialPostSkeletonLoader() {
  return (
    <>
      {[...Array(2)].map((el, i) => {
        return (
          <div key={`Loader-${i}`} className="mb-3">
            <div className="w-100">
              <Skeleton height={1} />
            </div>
            <div className="d-flex gap-3 align-items-center mt-3">
              <Skeleton circle={true} width={50} height={50} />
              <div className="w-100 d-flex justify-content-between align-items-center">
                <div className="w-25">
                  <Skeleton height={20} />
                  <Skeleton height={10} />
                </div>
                <div>
                  <Skeleton height={15} width={30} />
                </div>
              </div>
            </div>
            <div className="w-100 mt-2">
              <Skeleton height={200} />
            </div>
            <div className="w-100 mt-2">
              <Skeleton height={2} />
            </div>
            <div className="d-flex justify-content-between">
              <div className="d-flex gap-1">
                <Skeleton className="rounded-pill" height={25} width={20} />
                <Skeleton height={25} width={60} />
              </div>
              <div className="d-flex gap-1">
                <Skeleton className="rounded-pill" height={25} width={20} />
                <Skeleton height={25} width={60} />
              </div>
              <div className="d-flex gap-1">
                <Skeleton className="rounded-pill" height={25} width={20} />
                <Skeleton height={25} width={60} />
              </div>
            </div>
            <div className="w-100">
              <Skeleton height={2} />
            </div>
            <div className="d-flex gap-3 align-items-center mt-3">
              <Skeleton circle={true} width={50} height={50} />
              <div className="w-100 d-flex justify-content-between align-items-center">
                <div className="w-75">
                  <Skeleton height={40} />
                </div>
                <div>
                  <Skeleton height={40} width={30} />
                </div>
                <div>
                  <Skeleton height={40} width={30} />
                </div>
                <div>
                  <Skeleton height={40} width={30} />
                </div>
                <div>
                  <Skeleton height={40} width={30} />
                </div>
              </div>
            </div>
            <div className="w-100">
              <Skeleton height={1} />
            </div>
          </div>
        );
      })}
    </>
  );
}

export default SocialPostSkeletonLoader;
