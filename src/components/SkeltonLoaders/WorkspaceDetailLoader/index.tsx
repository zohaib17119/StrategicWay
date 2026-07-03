import React from "react";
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
          {/* <Skeleton height={20} width="100%" count={1} />
        <Skeleton height={20} width="80%" count={2} /> */}
        </div>
      </div>

      <div className="row mt-3">

        <div className='col-md-2'>
          <Skeleton height={50} width="100%" borderRadius={20} count={1} />
        </div>
        <div className='col-md-2'>
          <Skeleton height={50} width="100%" borderRadius={20} count={1} />
        </div>
        <div className='col-md-6'>
          <Skeleton height={50} width="100%" borderRadius={20} count={1} />
        </div>

      </div>

      <div className="row mt-3">

        <div className='col-md-1'>
          <Skeleton height={20} width="100%" count={1} />
        </div>
        <div className='col-md-1'>
          <Skeleton height={20} width="100%" count={1} />
        </div>

      </div>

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