import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function PerformanceReviewStatsCardsSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="row gy-3">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="col-md-6">
          <div
            style={{
              borderRadius: 12,
              padding: 16,
              border: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            <Skeleton height={12} width="55%" />
            <div style={{ marginTop: 10 }}>
              <Skeleton height={28} width="40%" />
            </div>
            <div style={{ marginTop: 10 }}>
              <Skeleton height={12} width="65%" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PerformanceReviewStatsCardsSkeleton;
