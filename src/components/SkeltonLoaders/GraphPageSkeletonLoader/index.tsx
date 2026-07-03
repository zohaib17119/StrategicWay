import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function GraphPageSkeletonLoader() {
  return (
    <>
      {/* <div className=' mb-3 w-50 rounded-circle  '>
        <Skeleton height={60} width={500} count={1} borderRadius={40} />
      </div> */}
        <div className="w-50 ">
          <div className="d-flex justify-content-between">
            <div className="w-50">
              <Skeleton count={1} height={50} />
            </div>
            <div className="w-25 d-flex gap-2">
              <div className="w-50">
                <Skeleton count={1} height={50} />
              </div>
              <div className="w-50">
                <Skeleton count={1} height={50} />
              </div>
            </div>
          </div>
          <div>
            <Skeleton count={1} height={180} />
          </div>
        </div>
        <div className="w-50">
          <div className="d-flex">
            <div className="w-25">
              <Skeleton count={1} height={50} />
            </div>
          </div>
          <div className="d-flex gap-4">
            <div className="w-50">
              <Skeleton count={1} height={90} />
            </div>
            <div className="w-50">
              <Skeleton count={1} height={90}/>
            </div>
          </div>
          <div className="d-flex gap-4">
            <div className="w-50">
              <Skeleton count={1} height={90}/>
            </div>
            <div className="w-50">
              <Skeleton count={1} height={90}/>
            </div>
          </div>
        </div>
      {/* </div>
      <div className="w-full d-flex justify-content-between gap-5">
        <div className="w-50">
          <Skeleton count={1} height={270} />
        </div>
        <div className="w-50">
          <div className="d-flex w-full gap-5 mb-4">
            <div className="w-50">
              <Skeleton count={1} height={120} />
            </div>
            <div className="w-50">
              <Skeleton count={1} height={120} />
            </div>
          </div>
          <div className="d-flex w-full gap-5">
            <div className="w-50">
              <Skeleton count={1} height={120} />
            </div>
            <div className="w-50">
              <Skeleton count={1} height={120} />
            </div>
          </div>
        </div>
      </div> */}
      {/* <div className='d-flex gap-3 align-items-center my-3'>
        <div className='w-100'>
          <Skeleton height={60} />
        </div>
      </div> */}
      {/* <PageSkeletonLoader /> */}
    </>
  );
}

export default GraphPageSkeletonLoader;