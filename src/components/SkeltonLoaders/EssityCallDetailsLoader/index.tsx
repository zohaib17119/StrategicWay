import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function EssityCallDetailsLoader() {
  return (
    <>
      <div className="row mt-2">
        <div className="col-md-3">
          <Skeleton height={50} count={1} />
        </div>
      </div>
      <div  className="row mt-2">
        <div className="col-md-6">
          <Skeleton height={80} />
          <Skeleton height={50} count={5} />
        </div>
        <div className="col-md-6">
          <Skeleton height={80} />
          <Skeleton height={50} count={6} />
        </div>
      </div>
      <div className="row">
        <div className="col-6">
          <Skeleton style={{borderRadius: "20px"}} height={150} />
        </div>
      </div>
    </>
  );
}

export default EssityCallDetailsLoader;
