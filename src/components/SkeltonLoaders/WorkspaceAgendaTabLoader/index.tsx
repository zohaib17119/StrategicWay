import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function WorkspaceAgendaTabLoader() {
  return (
    <>
    {[...Array(2)].map((el, i) => {
      return (
        <React.Fragment key={i}>
          <div className="row mt-3">
            <div className="col-md-6">
              <div>
                <Skeleton height={130} width="100%" borderRadius={10} count={1} />
              </div>
              <div className="row mt-2">
                <div className="col-md-10">
                  <Skeleton height={10} width={"50%"} count={1} />
                </div>
                <div className="col-md-2">
                  <Skeleton height={10} width={"100%"} count={1} />
                </div>
              </div>
              <div className="row">
                <div className="col-md-10">
                  <Skeleton height={10} width={"30%"} count={1} />
                </div>
                <div className="col-md-2">
                  <Skeleton height={10} width={"100%"} count={1} />
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div>
                <Skeleton height={130} width="100%" borderRadius={10} count={1} />
              </div>
              <div className="row mt-2">
                <div className="col-md-10">
                  <Skeleton height={10} width={"50%"} count={1} />
                </div>
                <div className="col-md-2">
                  <Skeleton height={10} width={"100%"} count={1} />
                </div>
              </div>
              <div className="row">
                <div className="col-md-10">
                  <Skeleton height={10} width={"30%"} count={1} />
                </div>
                <div className="col-md-2">
                  <Skeleton height={10} width={"100%"} count={1} />
                </div>
              </div>
            </div>
          </div>
        </React.Fragment>
      );
    })}
  </>
);
}

export default WorkspaceAgendaTabLoader;