import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function SubSpacesProfileLoader() {
  return (
    <>
      <div >
        <Skeleton width="220px" height="60px" count={1} />
      </div>
    </>
  );
}

export default SubSpacesProfileLoader;
