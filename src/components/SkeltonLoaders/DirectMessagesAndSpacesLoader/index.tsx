import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function ChatsSkeletonLoader() {
  return (
    <div className="row gy-1">
      {[...Array(4)].map((el, i) => {
        return (
          <React.Fragment key={i}>
            <div className="col-md-12 col-lg-12">
              <div className="row mt-3" style={{ display: 'flex',alignItems: "center" }}>
                <div className="col-md-1 col-lg-1">
                  <Skeleton
                    width="45px"
                    height="45px"
                    borderRadius="50%"
                    count={1}
                  />
                </div>
                <div className="col-md-2 col-lg-3">
                  <Skeleton width="100%" height={30} count={1} />
                </div>
                <div className="col-md-1 col-lg-1" style={{ justifyContent: "end" }}>
                  <Skeleton width="100%" height={30} count={1} />
                </div>
              </div>
              <div className="row mt-3">
                <div className="col-md-12 col-lg-11">
                  <Skeleton
                    width="100%"
                    height={50}
                    count={1}
                    style={{ borderRadius: "0 10px 10px" }}
                  />
                </div>
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default ChatsSkeletonLoader;
