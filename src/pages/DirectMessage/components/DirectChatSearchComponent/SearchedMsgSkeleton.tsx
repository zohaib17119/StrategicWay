import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const SearchedMsgSkeleton = () => {
    return (
        <div className="py-3 px-4" style={{ width: "100%" }}>
            {/* Top row: avatar and name */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <Skeleton style={{marginLeft:'5px'}} circle height={50} width={50} />
                <div >
                    <Skeleton style={{margin:'0px'}} height={12} width={120} />
                    <Skeleton height={8} width={120} />
                </div>
            </div>

            {/* Bottom row */}
            {/* <div style={{ marginTop: "1rem" }}>
        <Skeleton height={20} width={`100%`} />
      </div> */}
        </div>
    );
};

export default SearchedMsgSkeleton;
