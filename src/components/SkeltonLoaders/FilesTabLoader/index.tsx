import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function FilesTabLoader() {
  return (
    <>
      {/* <div className="mt-3">
        <Skeleton height={30} borderRadius={30} />
      </div> */}
      {/* <div className="mt-3">
        <Skeleton height={40} borderRadius={30} />
      </div> */}
      <div className="mt-3 d-flex justify-content-center gap-2">
        <div>
          <Skeleton height={20} width={100} />
        </div>
        <div>
          <Skeleton height={20} width={100} />
        </div>
        <div>
          <Skeleton height={20} width={100} />
        </div>
      </div>

      {[...Array(4)].map((el, i) => {
        return (
          <React.Fragment key={i}>
            <div className="justify-content-between d-flex mt-3">
              <div>
                <Skeleton height={20} width={100} />
              </div>
              <div>
                <Skeleton height={20} width={100} />
              </div>
            </div>

            <div>
              <Skeleton height={100} />
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
}

export default FilesTabLoader;
