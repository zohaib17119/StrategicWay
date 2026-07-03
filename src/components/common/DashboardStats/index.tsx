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

interface DashboardStatsProps {
  statCards: StatCard[];
  chartData: ChartData[];
  chartTitle?: string;
  chartSubtitle?: string;
}

const DashboardStats: React.FC<DashboardStatsProps> = ({
  statCards,
  chartData,
  chartTitle = "Course Performance Overview",
  chartSubtitle = "Student enrollment and completion status by course"
}) => {
  // Custom tooltip for the chart
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className={styles.customTooltip}>
          <p className={styles.tooltipLabel}>{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={styles.dashboardStatsWrapper}>
      {/* Stat Cards Row */}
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

      {/* Chart Section */}
      <div className={styles.chartSection}>
        <div className={styles.chartHeader}>
          <div>
            <h3 className={styles.chartTitle}>{chartTitle}</h3>
            <p className={styles.chartSubtitle}>{chartSubtitle}</p>
          </div>
        </div>

        <div className={styles.chartWrapper}>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
            >
              <CartesianGrid strokeDasharray="0" stroke="#f3f4f6" vertical={false} />
              <XAxis 
                dataKey="label" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6b7280', fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9ca3af', fontSize: 12 }}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0, 0, 0, 0.05)' }} />
              {/* <Bar dataKey="enrolled" stackId="a" fill="#fbbf24" radius={[0, 0, 0, 0]} /> */}
              <Bar dataKey="completed" stackId="a" fill="#f2bd2c" radius={[0, 0, 0, 0]} />
              <Bar dataKey="notCompleted" stackId="a" fill="#7b0707" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;
