import React from "react";
import styles from "./style.module.scss";

interface SkeletonLoaderProps {
  rows?: number; // Number of rows to display
}

const DataMatchingLoader: React.FC<SkeletonLoaderProps> = ({ rows = 5 }) => {
  return (
    <div className={styles.skeletonLoader}>
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className={styles.skeletonRow}>
          <div className={styles.skeletonCell} style={{ width: "38%" }}></div>
          <div className={styles.skeletonCell} style={{ width: "38%" }}></div>
          <div className={styles.skeletonCell} style={{ width: "20%" }}></div>
        </div>
      ))}
    </div>
  );
};

export default DataMatchingLoader;