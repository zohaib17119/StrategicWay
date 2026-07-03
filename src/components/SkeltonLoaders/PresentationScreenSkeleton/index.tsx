import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const skeletonData = [
  { height: 70, colClass: "col-md-5", spacing: "gy-4 my-4" },
  { height: 500, colClass: "col-md-12", spacing: "gy-2 my-2" },
  { height: 120, colClass: "col-md-12", spacing: "gy-2 my-2" },
];

const PresentationScreenSkeleton = () => {
  return (
    <div>
      {skeletonData.map((item, index) => (
        <div key={index} className={`row ${item.spacing}`}>
          <div className={item.colClass}>
            <Skeleton height={item.height}/>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PresentationScreenSkeleton;
