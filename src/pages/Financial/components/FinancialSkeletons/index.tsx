import React from "react";
import styles from "./styles.module.scss";

// Overview Tab Skeleton
export const OverviewSkeleton: React.FC = () => {
  return (
    <div className={styles.skeletonWrapper}>
      {/* Prompt Bar Skeleton */}
      <div className={styles.promptBarSkeleton}>
        <div className={styles.promptInputSkeleton}>
          <div className={styles.iconSkeleton}></div>
          <div className={styles.inputTextSkeleton}></div>
        </div>
        <div className={styles.buttonSkeleton}></div>
      </div>

      {/* Metrics Cards Skeleton */}
      <div className={styles.metricsGrid}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={styles.metricCardSkeleton}>
            <div className={styles.metricLabelSkeleton}></div>
            <div className={styles.metricValueSkeleton}></div>
            <div className={styles.metricSubtextSkeleton}></div>
          </div>
        ))}
      </div>

      {/* Exception Queue Skeleton */}
      <div className={styles.sectionSkeleton}>
        <div className={styles.sectionHeaderSkeleton}>
          <div className={styles.sectionTitleSkeleton}></div>
          <div className={styles.linkButtonSkeleton}></div>
        </div>
        <div className={styles.exceptionCardSkeleton}>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={styles.exceptionRowSkeleton}>
              <div className={styles.exceptionContentSkeleton}>
                <div className={styles.exceptionTitleSkeleton}></div>
                <div className={styles.exceptionSubtitleSkeleton}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Forecast Section Skeleton */}
      <div className={styles.sectionSkeleton}>
        <div className={styles.sectionHeaderSkeleton}>
          <div className={styles.sectionTitleSkeleton}></div>
        </div>
        <div className={styles.forecastCardSkeleton}>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={styles.forecastLineSkeleton}></div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Account Payables Tab Skeleton
export const AccountPayablesSkeleton: React.FC = () => {
  return (
    <div className={styles.skeletonWrapper}>
      {/* Section Header with Filter Tabs */}
      <div className={styles.sectionSkeleton}>
        <div className={styles.sectionHeaderSkeleton}>
          <div className={styles.sectionTitleSkeleton}></div>
          <div className={styles.filterTabsSkeleton}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={styles.filterTabSkeleton}></div>
            ))}
          </div>
        </div>

        {/* Table Skeleton */}
        <div className={styles.tableCardSkeleton}>
          {/* Header Row */}
          <div className={styles.tableHeaderSkeleton}>
            <div className={styles.headerCellSkeleton} style={{ width: "25%" }}></div>
            <div className={styles.headerCellSkeleton} style={{ width: "15%" }}></div>
            <div className={styles.headerCellSkeleton} style={{ width: "20%" }}></div>
            <div className={styles.headerCellSkeleton} style={{ width: "15%" }}></div>
            <div className={styles.headerCellSkeleton} style={{ width: "25%" }}></div>
          </div>

          {/* Data Rows */}
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className={styles.tableRowSkeleton}>
              <div className={styles.vendorCellSkeleton}>
                <div className={styles.avatarSkeleton}></div>
                <div className={styles.vendorTextSkeleton}>
                  <div className={styles.vendorNameSkeleton}></div>
                  <div className={styles.vendorSubSkeleton}></div>
                </div>
              </div>
              <div className={styles.cellSkeleton}></div>
              <div className={styles.cellGroupSkeleton}>
                <div className={styles.cellSkeleton}></div>
                <div className={styles.cellSmallSkeleton}></div>
              </div>
              <div className={styles.cellSkeleton}></div>
              <div className={styles.statusCellSkeleton}>
                <div className={styles.statusChipSkeleton}></div>
                <div className={styles.actionButtonSkeleton}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Account Receivables Tab Skeleton
export const AccountReceivablesSkeleton: React.FC = () => {
  return (
    <div className={styles.skeletonWrapper}>
      {/* Summary Cards */}
      <div className={styles.arMetricsGrid}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`${styles.arMetricCardSkeleton} ${i === 3 ? styles.toneRed : i === 4 ? styles.toneBlue : ""}`}>
            <div className={styles.arMetricLabelSkeleton}></div>
            <div className={styles.arMetricValueSkeleton}></div>
            <div className={styles.arMetricSubSkeleton}></div>
          </div>
        ))}
      </div>

      {/* Section Header with Create Button and Filter Tabs */}
      <div className={styles.sectionSkeleton}>
        <div className={styles.sectionHeaderSkeleton}>
          <div className={styles.sectionTitleWithButtonSkeleton}>
            <div className={styles.sectionTitleSkeleton}></div>
            <div className={styles.createButtonSkeleton}></div>
          </div>
          <div className={styles.filterTabsSkeleton}>
            {[1, 2, 3].map((i) => (
              <div key={i} className={styles.filterTabSkeleton}></div>
            ))}
          </div>
        </div>

        {/* Table Skeleton */}
        <div className={styles.tableCardSkeleton}>
          {/* Header Row */}
          <div className={styles.tableHeaderSkeleton}>
            <div className={styles.headerCellSkeleton} style={{ width: "25%" }}></div>
            <div className={styles.headerCellSkeleton} style={{ width: "15%" }}></div>
            <div className={styles.headerCellSkeleton} style={{ width: "15%" }}></div>
            <div className={styles.headerCellSkeleton} style={{ width: "15%" }}></div>
            <div className={styles.headerCellSkeleton} style={{ width: "30%" }}></div>
          </div>

          {/* Data Rows */}
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className={styles.tableRowSkeleton}>
              <div className={styles.vendorCellSkeleton}>
                <div className={styles.avatarSkeleton}></div>
                <div className={styles.vendorTextSkeleton}>
                  <div className={styles.vendorNameSkeleton}></div>
                  <div className={styles.vendorSubSkeleton}></div>
                </div>
              </div>
              <div className={styles.cellSkeleton}></div>
              <div className={styles.cellGroupSkeleton}>
                <div className={styles.cellSkeleton}></div>
                <div className={styles.cellSmallSkeleton}></div>
              </div>
              <div className={styles.cellSkeleton}></div>
              <div className={styles.statusCellSkeleton}>
                <div className={styles.statusTextSkeleton}></div>
                <div className={styles.actionButtonGroupSkeleton}>
                  <div className={styles.actionButtonSmallSkeleton}></div>
                  <div className={styles.actionButtonSkeleton}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Bank Reconciliation Tab Skeleton
export const BankReconciliationSkeleton: React.FC = () => {
  return (
    <div className={styles.skeletonWrapper}>
      {/* Stats Cards */}
      <div className={styles.brStatsGrid}>
        {[1, 2, 3].map((i) => (
          <div key={i} className={styles.brStatCardSkeleton}>
            <div className={styles.brStatValueSkeleton}></div>
            <div className={styles.brStatLabelSkeleton}></div>
          </div>
        ))}
      </div>

      {/* Split Grid - Two Tables Side by Side */}
      <div className={styles.splitGridSkeleton}>
        {/* Left Table */}
        <div className={styles.brTableCardSkeleton}>
          <div className={styles.brTableHeaderSkeleton}>
            <div className={styles.headerCellSkeleton}></div>
            <div className={styles.headerCellSkeleton}></div>
            <div className={styles.headerCellSkeleton}></div>
            <div className={styles.headerCellSkeleton}></div>
          </div>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={styles.brTableRowSkeleton}>
              <div className={styles.brCellSkeleton}></div>
              <div className={styles.brCellSkeleton}></div>
              <div className={styles.brCellSkeleton}></div>
              <div className={styles.brCellButtonSkeleton}></div>
            </div>
          ))}
        </div>

        {/* Right Table */}
        <div className={styles.brTableCardSkeleton}>
          <div className={styles.brTableHeaderSkeleton}>
            <div className={styles.headerCellSkeleton}></div>
            <div className={styles.headerCellSkeleton}></div>
            <div className={styles.headerCellSkeleton}></div>
            <div className={styles.headerCellSkeleton}></div>
          </div>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={styles.brTableRowSkeleton}>
              <div className={styles.brCellSkeleton}></div>
              <div className={styles.brCellSkeleton}></div>
              <div className={styles.brCellSkeleton}></div>
              <div className={styles.brCellButtonSkeleton}></div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Bar */}
      <div className={styles.filterBarSkeleton}>
        <div className={styles.dateInputSkeleton}></div>
        <div className={styles.dateInputSkeleton}></div>
        <div className={styles.submitButtonSkeleton}></div>
      </div>

      {/* Matching Results Section */}
      <div className={styles.sectionSkeleton}>
        <div className={styles.sectionHeaderSkeleton}>
          <div className={styles.sectionTitleSkeleton}></div>
        </div>
        <div className={styles.matchingTableCardSkeleton}>
          <div className={styles.matchingTableHeaderSkeleton}>
            <div className={styles.headerCellSkeleton}></div>
            <div className={styles.headerCellSkeleton}></div>
            <div className={styles.headerCellSkeleton}></div>
            <div className={styles.headerCellSkeleton}></div>
            <div className={styles.headerCellSkeleton}></div>
          </div>
          {[1, 2, 3].map((i) => (
            <div key={i} className={styles.matchingTableRowSkeleton}>
              <div className={styles.brCellSkeleton}></div>
              <div className={styles.brCellSkeleton}></div>
              <div className={styles.brCellSkeleton}></div>
              <div className={styles.statusChipSkeleton}></div>
              <div className={styles.brCellButtonSkeleton}></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default {
  OverviewSkeleton,
  AccountPayablesSkeleton,
  AccountReceivablesSkeleton,
  BankReconciliationSkeleton,
};
