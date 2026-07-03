import Skeleton from "react-loading-skeleton";

function AiLearningAvatarLoader() {
  return (
    <div className="d-flex flex-wrap justify-content-center gap-3">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} style={{ width: '120px' }} >
          <Skeleton borderRadius={6} height={105} width="100%" />
        </div>
      ))}
    </div>
  );
}

export default AiLearningAvatarLoader;
