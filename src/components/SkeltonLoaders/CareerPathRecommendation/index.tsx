import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function CareerPathRecommendationSkeletonLoader() {
  return (
    <>
      {[...Array(10)].map((_, rowIndex) => (
        <div key={rowIndex} style={{ width: "85%" }} className="my-2">
          <div>
            <Skeleton count={1} height={210} borderRadius={20} />
          </div>
        </div>
      ))}
    </>
  );
}

export default CareerPathRecommendationSkeletonLoader;