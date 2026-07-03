import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss";

interface Props {
  count?: number;
  avatarCount?: number;
}

const SequenceTaskLoader = ({ avatarCount = 5 }: { avatarCount?: number }) => {
  return (
    <div className={Styles.taskCard} style={{ cursor: "default" }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className={Styles.SequenceStatus} style={{ width: "fit-content" }}>
          <Skeleton width={80} height={14} />
        </div>

        <div className={Styles.SequenceName} style={{ marginTop: 6 }}>
          <Skeleton width={"55%"} height={28} />
        </div>

        <div className={Styles.SequenceDescription} style={{ marginTop: 8 }}>
          <Skeleton width={"85%"} height={18} />
        </div>

        <div className="d-flex align-items-center flex-wrap" style={{ gap: 8, marginTop: 10 }}>
          {Array.from({ length: avatarCount }).map((_, i) => (
            <Skeleton key={i} circle width={28} height={28} />
          ))}
        </div>
      </div>

      <div className="d-flex flex-column align-items-end" style={{ minWidth: 120, marginLeft: 16 }}>
        <div className="d-flex gap-3 mb-2" style={{ width: 72, justifyContent: "flex-end" }}>
          <Skeleton width={24} height={24} />
          <Skeleton width={24} height={24} />
        </div>
        <div className={Styles.SequenceTime}>
          <Skeleton width={90} height={14} />
        </div>
      </div>
    </div>
  );
};

export default function SkeletonEngagementSequenceCard({ count = 1, avatarCount = 5 }: Props) {
  if (count <= 1) return <SequenceTaskLoader avatarCount={avatarCount} />;

  return (
    <div className="d-flex flex-column">
      {Array.from({ length: count }).map((_, idx) => (
        <SequenceTaskLoader key={idx} avatarCount={avatarCount} />
      ))}
    </div>
  );
}
