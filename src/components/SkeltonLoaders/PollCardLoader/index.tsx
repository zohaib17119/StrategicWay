import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function PollCardLoader() {
  return (
    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <div style={{ width: "100%", height: "500px" }}>
          <Skeleton height={500} width={835} borderRadius={10} />
        </div>
    </div>
  );
}

export default PollCardLoader;