import React from "react"

function SkeletonLoading({loaded , children , loader} : {loaded : boolean , children : React.ReactNode , loader : React.ReactNode}) {
  return (
    <>
    {
        loaded ? children  : loader
    }
    </>
  );
}

export default SkeletonLoading;
