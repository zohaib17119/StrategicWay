import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function CrmMessageSkeletonLoader() {
  return (
    <div>
      {[...Array(3)].map((_, index) => (
        <div key={index} className="row align-items-center py-3">
          {/* User info section */}
          <div className="col-lg-12 d-flex align-items-center gap-3 mb-2">
            {/* Avatar skeleton */}
            <Skeleton
              width="32px"
              height="32px"
              borderRadius="50%"
              count={1}
            />
            
            {/* Name skeleton */}
            <Skeleton
              width="120px"
              height="20px"
              count={1}
            />
            
            {/* Date skeleton */}
            <Skeleton
              width="80px"
              height="20px"
              count={1}
            />
          </div>
          
          {/* Message box section */}
          <div className="col-lg-12">
            <div style={{ 
              padding: "12px 16px", 
              backgroundColor: "#f8f9fa", 
              borderRadius: "8px",
              marginBottom: "8px"
            }}>
              <Skeleton
                width="100%"
                height="16px"
                count={2}
                style={{ marginBottom: "4px" }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CrmMessageSkeletonLoader;