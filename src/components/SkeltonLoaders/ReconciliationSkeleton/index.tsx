import React from "react";
import styles from "./style.module.scss";
import Heading from "src/components/common/Heading";

interface ReconciliationSkeletonProps {
  rows?: number; // Number of rows to display
}

const ReconciliationSkeleton: React.FC<ReconciliationSkeletonProps> = ({ rows = 7 }) => {
  return (
    <div className={`bg-white p-4 ${styles.reconciliationSkeletonBox}`}>
      {/* Title skeleton */}
      <div className={styles.titleHeading}>
        <Heading variant="heading2" label="Reconciliation" />
      </div>
      
      <div className={styles.scrollWrapper}>
        {/* Header Table skeleton */}
        <table className={`w-full ${styles.headerTable}`}>
          <colgroup>
            <col style={{ width: "25%" }} />
            <col style={{ width: "25%" }} />
            <col style={{ width: "25%" }} />
            <col style={{ width: "25%" }} />
          </colgroup>
          <thead>
            <tr className="text-gray-500 text-sm">
              <th className={`${styles.boxHeading} text-left pb-2`}>
               MATCH%
              </th>
              <th className={`${styles.boxHeading} text-left pb-2`}>
               PARAMETERS
              </th>
              <th className={`${styles.boxHeading} text-left pb-2`}>
                COUNT
              </th>
              <th className={`${styles.boxHeading} text-left pb-2`}>
               ACTION
              </th>
            </tr>
          </thead>
        </table>

        {/* Scrollable Body skeleton */}
        <div className={styles.scrollableBody}>
          <table className={`w-full ${styles.bodyTable}`}>
            <colgroup>
              <col style={{ width: "25%" }} />
              <col style={{ width: "25%" }} />
              <col style={{ width: "25%" }} />
              <col style={{ width: "25%" }} />
            </colgroup>
            <tbody>
              {Array.from({ length: rows }).map((_, rowIndex) => (
                <tr key={rowIndex} className="border-t text-sm">
                  <td className={`${styles.boxData} py-2`}>
                    <div className={styles.cellSkeleton} style={{ width: "60%" }}></div>
                  </td>
                  <td className={`${styles.boxData} py-2`}>
                    <div className={styles.cellSkeleton} style={{ width: "90%" }}></div>
                  </td>
                  <td className={`${styles.boxData} py-2`}>
                    <div className={styles.cellSkeleton} style={{ width: "70%" }}></div>
                  </td>
                  <td className={`${styles.boxData} py-2`} style={{ textAlign: 'center' }}>
                    <div className={styles.buttonSkeleton}></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReconciliationSkeleton;
