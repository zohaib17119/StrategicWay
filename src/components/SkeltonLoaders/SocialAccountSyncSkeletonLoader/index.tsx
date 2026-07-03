import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function SocialAccountSyncSkeletonLoader() {
  return (
    <>

      {/* LinkedIn Section */}
      <div className='d-flex gap-3 align-items-center justify-content-between mt-3 p-3' style={{ border: '1px solid #e0e0e0', borderRadius: '8px' , padding: '30px', width:'70%' }}>
        <div className='d-flex gap-3 align-items-center'>
          <Skeleton circle={true} width={40} height={40} />
          <Skeleton height={20} width={80} />
        </div>
        <div className='d-flex gap-3 align-items-center'>
          <Skeleton height={20} width={100} />
          <Skeleton circle={true} width={20} height={20} />
        </div>
      </div>

      {/* YouTube Section */}
      <div className='d-flex gap-3 align-items-center justify-content-between mt-3 p-3' style={{ border: '1px solid #e0e0e0', borderRadius: '8px' , padding: '30px', width:'70%' }}>
        <div className='d-flex gap-3 align-items-center'>
          <Skeleton circle={true} width={40} height={40} />
          <Skeleton height={20} width={80} />
        </div>
        <div className='d-flex gap-3 align-items-center'>
          <Skeleton height={20} width={100} />
          <Skeleton circle={true} width={20} height={20} />
        </div>
      </div>

      {/* Google My Business Section */}
      <div className='d-flex gap-3 align-items-center justify-content-between mt-3 p-3' style={{ border: '1px solid #e0e0e0', borderRadius: '8px' , padding: '30px', width:'70%' }}>
        <div className='d-flex gap-3 align-items-center'>
          <Skeleton circle={true} width={40} height={40} />
          <Skeleton height={20} width={150} />
        </div>
        <div className='d-flex gap-3 align-items-center'>
          <Skeleton height={20} width={100} />
          <Skeleton circle={true} width={20} height={20} />
        </div>
      </div>

      {/* Facebook Section */}
      <div className='d-flex gap-3 align-items-center justify-content-between mt-3 p-3' style={{ border: '1px solid #e0e0e0', borderRadius: '8px' , padding: '30px', width:'70%' }}>
        <div className='d-flex gap-3 align-items-center'>
          <Skeleton circle={true} width={40} height={40} />
          <Skeleton height={20} width={80} />
        </div>
        <div className='d-flex gap-3 align-items-center'>
          <Skeleton height={20} width={100} />
          <Skeleton circle={true} width={20} height={20} />
        </div>
      </div>
    </>
  );
}

export default SocialAccountSyncSkeletonLoader;