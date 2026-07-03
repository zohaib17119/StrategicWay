import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function PerformanceReviewChartSkeleton({ height = 260 }: { height?: number }) {
  return (
    <div style={{ width: "100%" }}>
      <Skeleton height={height} width="100%" />
    </div>
  );
}

export default PerformanceReviewChartSkeleton;
