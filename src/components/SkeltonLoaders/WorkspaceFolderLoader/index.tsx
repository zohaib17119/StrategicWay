import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function PageSkeletonLoader() {
  return (
    <>

      {[...Array(2)].map((el, i) => {

        return (
          <React.Fragment key={i}>
            <div className="row mt-5">

              <div className='col-md-3'>
                <Skeleton height={30} width="100%" count={1} />
              </div>
              <div className='col-md-1 d-flex flex-column justify-content-center'>
                <Skeleton height={10} width="100%" count={1} />
              </div>

            </div>

            <div className="row mt-3">

              <div className='col-md-3'>
                <Skeleton height={200} width="100%" count={1} />
              </div>
              <div className='col-md-3'>
                <Skeleton height={200} width="100%" count={1} />
              </div>
              <div className='col-md-3'>
                <Skeleton height={200} width="100%" count={1} />
              </div>
              <div className='col-md-3'>
                <Skeleton height={200} width="100%" count={1} />
              </div>

            </div>
          </React.Fragment>
        )
      })}
    </>
  );
}

export default PageSkeletonLoader;