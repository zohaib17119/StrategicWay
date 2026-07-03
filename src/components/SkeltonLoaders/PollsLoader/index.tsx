import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function PollsLoader() {
  return (
    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
      {[...Array(3)].map((el, i) => (
        <div key={i} style={{ width: "300px", height: "200px" }}>
          <Skeleton height={200} width={300} borderRadius={10} />
        </div>
      ))}
    </div>
  );
}

export default PollsLoader;