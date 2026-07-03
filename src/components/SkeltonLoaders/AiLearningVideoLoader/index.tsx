import Skeleton from "react-loading-skeleton";

function AiLearningVideoLoader() {
  return (
    <>
        <div>
          <Skeleton height={500} width="100%" count={1} />
        </div>
    </>
  );
}

export default AiLearningVideoLoader;