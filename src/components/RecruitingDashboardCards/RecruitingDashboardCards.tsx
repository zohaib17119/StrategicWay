// src/components/DashboardTab.tsx

import React from 'react';
import Styles from './styles.module.scss';
import Heading from '../common/Heading';
import SkeletonLoading from '../SkeletonLoading';
import DashboardCardSkeletonLoader from '../SkeltonLoaders/RecruitmentDashboardLoader';

interface DashboardTabProps {
  title: string;
  count: number;
}

const DashboardCards: React.FC<DashboardTabProps> = ({ title, count }) => {
  return (
    
      <div className={Styles.dashboardTab}>
        <SkeletonLoading loaded={count >= 0 ? true : false}
      loader={<DashboardCardSkeletonLoader />}>
        <div className={Styles.dashboardTabName}>
          <Heading label={title} variant='heading2' className="f28" />
        </div>
        <div className={Styles.dashboardTabCount}>
          <Heading label={`${count}`} variant='heading2' className="f45 c-primary" />
        </div>
        </SkeletonLoading>
      </div>
    
  );
};

export default DashboardCards;
