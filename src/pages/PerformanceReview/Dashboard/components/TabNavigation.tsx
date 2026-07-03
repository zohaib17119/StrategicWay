import React from 'react';
import Styles from './TabNavigation.module.scss';

interface ITabNavigationProps {
  activeTab: 'goals' | 'tasks';
  onTabChange: (tab: 'goals' | 'tasks') => void;
  fromDate?: string;
  toDate?: string;
  onFromDateChange?: (date: string) => void;
  onToDateChange?: (date: string) => void;
}

const TabNavigation: React.FC<ITabNavigationProps> = ({ 
  activeTab, 
  onTabChange,
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange
}) => {
  return (
    <div className={Styles.tabNavigation}>
      <div className={Styles.tabs}>
        <button 
          className={`${Styles.tab} ${activeTab === 'goals' ? Styles.active : ''}`}
          onClick={() => onTabChange('goals')}
        >
          Goals
        </button>
        <button 
          className={`${Styles.tab} ${activeTab === 'tasks' ? Styles.active : ''}`}
          onClick={() => onTabChange('tasks')}
        >
          Tasks
        </button>
      </div>
      <div className={Styles.dateFilters}>
        <div className={Styles.dateInput}>
          <label>From:</label>
          <input 
            type="date" 
            value={fromDate} 
            required
            className={Styles.dateField}
            placeholder="MM/DD/YYYY"
            onChange={(e) => onFromDateChange?.(e.target.value)}
          />
        </div>
        <div className={Styles.dateInput}>
          <label>To:</label>
          <input 
            type="date" 
            value={toDate} 
            required
            className={Styles.dateField}
            placeholder="MM/DD/YYYY"
            onChange={(e) => onToDateChange?.(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default TabNavigation;
