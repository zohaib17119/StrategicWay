import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function SubSpacesHeaderLoader() {
  return (
    <>
      <div >
        <Skeleton width="420px" height="40px" count={1} />
      </div>
    </>
  );
}

export default SubSpacesHeaderLoader;
