import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import styles from './styles.module.scss';

export interface StatCard {
  title: string;
  value: string | number;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: React.ReactNode;
}

export interface ChartData {
  label: string;
  enrolled: number;
  completed: number;
  notCompleted: number;
}

interface FinanceStatsProps {
  statCards: StatCard[];
}

const FinanceStats: React.FC<FinanceStatsProps> = ({
  statCards,
}) => {
  return (
    <div className={styles.dashboardStatsWrapper}>
      <Row className={styles.statsCardsRow}>
        {statCards.map((card, index) => (
          <Col key={index} xs={12} sm={6} lg={3} className={styles.statCardCol}>
            <div className={styles.statCard}>
              <div className={styles.statCardHeader}>
                <span className={styles.statCardTitle}>{card.title}</span>
                <span className={styles.statCardIcon}>{card.icon}</span>
              </div>
              <div className={styles.statCardValue}>{card.value}</div>
              <div className={`${styles.statCardChange} ${card.changeType === 'increase' ? styles.increase : styles.decrease}`}>
                <span className={styles.changeIcon}>
                  {card.changeType === 'increase' ? '↗' : '↘'}
                </span>
                <span className={styles.changeText}>{card.change} from last month</span>
              </div>
            </div>
          </Col>
        ))}
      </Row>

    
    </div>
  );
};

export default FinanceStats;
