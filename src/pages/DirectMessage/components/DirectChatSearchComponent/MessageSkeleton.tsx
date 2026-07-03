import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const MessageSkeleton = () => {
  return (
    <div className="py-2" style={{ width: "100%" }}>
      {/* Top row: avatar and name */}
      <div className=" pt-1" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <Skeleton circle height={62} width={62} />
        <Skeleton height={20} width={120} />
      </div>

      {/* Bottom row */}
      <div style={{ marginTop: "1rem" }}>
        <Skeleton height={20} width={`100%`} />
      </div>
    </div>
  );
};

export default MessageSkeleton;
