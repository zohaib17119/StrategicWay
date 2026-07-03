import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const DashboardSpeedoMeterLoader = () => {
  return (
    <div style={{ width: "100%" }} className="my-2">
      <Skeleton count={1} height={360} borderRadius={10} />
    </div>
  );
};

export default DashboardSpeedoMeterLoader;
