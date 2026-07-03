import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const DashboardAnalyzeLoader = (props?:any) => {
  return (
    <div style={{ width: props?.width || "100%" }} className="my-2">
      <Skeleton count={1} height={props?.height || 500} borderRadius={10} />
    </div>
  );
};

export default DashboardAnalyzeLoader;
