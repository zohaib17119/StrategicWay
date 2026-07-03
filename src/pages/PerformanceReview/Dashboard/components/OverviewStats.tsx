import React from 'react';
import Styles from './OverviewStats.module.scss';

interface IStatItem {
  label: string;
  value: string;
  count: string;
  color: string;
}

interface IOverviewStatsProps {
  stats: IStatItem[];
  title?: string;
}

const OverviewStats: React.FC<IOverviewStatsProps> = ({ stats, title = 'Overview' }) => {
  return (
    <div className={Styles.overviewStats}>
      <h3 className={Styles.title}>{title}</h3>
      <div className={Styles.statsGrid}>
        {stats.map((stat, index) => (
          <div key={index} className={Styles.statCard}>
            <div className={Styles.statLabel} style={{ color: stat.color }}>
              {stat.label}
            </div>
            <div className={Styles.statValue}>{stat.value}</div>
            <div className={Styles.statCount}>{stat.count}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OverviewStats;
