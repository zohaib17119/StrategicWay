import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function RecommendationLoader() {
  return (
    <>
      {[...Array(5)].map((el, i) => {
        return (
          <div key={`Loader-${i}`} className="mt-3">
            <Skeleton height={15} />
            <Skeleton height={30} />
            <div className="w-100">
              <Skeleton height={20} />
            </div>
            <div className="mt-4 text-right">
              <Skeleton width={80} height={40} style={{ float: "right" }} />
            </div>
          </div>
        );
      })}
    </>
  );
}

export default RecommendationLoader;
