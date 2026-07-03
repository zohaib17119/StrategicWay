import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function ResourceAboutSkeletonLoader() {
  return (
    <>
      <div className="align-items-center mt-3">
        <Skeleton circle={true} width={90} height={90} />
        <div className="w-25 mt-2">
          <Skeleton height={40} />
        </div>
      </div>
      <div className="w-100 mt-2">
        <Skeleton height={80} />
      </div>
      <div className="d-flex gap-3 align-items-center mt-3">
        <Skeleton circle={true} width={50} height={50} />
        <div className="w-25">
          <Skeleton height={40} />
        </div>
      </div>
      <div className="rounded-pill overflow-hidden mt-3 mb-3 w-25">
        <Skeleton height={40} />
      </div>

      <div className="mt-5 mb-3 w-25">
        <Skeleton height={40} />
      </div>
      <div className="d-flex gap-3 align-items-center mt-1">
        <Skeleton circle={true} width={60} height={60} />
        <div className="d-flex justify-content-between w-100">
          <div className="w-25">
            <Skeleton height={40} />
          </div>
          <div className="w-25">
            <Skeleton height={40} />
          </div>
        </div>
      </div>
      <div className="d-flex gap-3 align-items-center mt-1">
        <Skeleton circle={true} width={60} height={60} />
        <div className="d-flex justify-content-between w-100">
          <div className="w-25">
            <Skeleton height={40} />
          </div>
          <div className="w-25">
            <Skeleton height={40} />
          </div>
        </div>
      </div>
      <div className="d-flex gap-3 align-items-center mt-1">
        <Skeleton circle={true} width={60} height={60} />
        <div className="d-flex justify-content-between w-100">
          <div className="w-25">
            <Skeleton height={40} />
          </div>
          <div className="w-25">
            <Skeleton height={40} />
          </div>
        </div>
      </div>
    </>
  );
}

export default ResourceAboutSkeletonLoader;
