import React from "react";
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'


function RecommendationLoader() {
  return (
    <>
      {[...Array(3)].map((el, i) => {
        return (
          <React.Fragment key={i}>
            <div className="my-3 p-3" style={{ border: '1px solid #e0e0e0', borderRadius: '8px' }}>
              <div className="mb-2">
                <Skeleton height={16} width="25%" count={1} />
              </div>
              
              {/* Avatar and Contact Info Section */}
              <div className="d-flex align-items-center gap-3 my-2">
                <div>
                  <Skeleton 
                    height={48} 
                    width={48} 
                    borderRadius="50%" 
                    count={1} 
                  />
                </div>
                
                {/* Contact Details */}
                <div className="flex-grow-1">
                  {/* Name */}
                  <Skeleton height={22} width="60%" count={1} className="mb-1" />
                  {/* Job Title */}
                  <Skeleton height={16} width="80%" count={1} className="mb-1" />
                  {/* Location */}
                  <Skeleton height={14} width="70%" count={1} />
                </div>
              </div>
              
              {/* Button and Icons Section */}
              <div className="mt-4 d-flex justify-content-between align-items-center">
                {/* Add to List Button */}
                <Skeleton height={32} width="25%" borderRadius="4px" count={1} />
                
                {/* Contact Icons */}
                <div className="d-flex gap-2">
                  <Skeleton height={20} width={20} borderRadius="50%" count={1} />
                  <Skeleton height={20} width={20} borderRadius="50%" count={1} />
                  <Skeleton height={20} width={20} borderRadius="50%" count={1} />
                </div>
              </div>
            </div>
          </React.Fragment>
        )
      })
      }
    </>
  );
}

export default RecommendationLoader;