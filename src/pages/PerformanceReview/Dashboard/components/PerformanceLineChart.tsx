import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Styles from './PerformanceLineChart.module.scss';

interface IPerformanceLineChartProps {
  data: number[];
  labels: string[];
  isTasksChart?: boolean;
}

const PerformanceLineChart: React.FC<IPerformanceLineChartProps> = ({ data, labels, isTasksChart = false }) => {
  // Transform data for Recharts
  const chartData = data.map((value, index) => ({
    name: labels[index],
    value: value
  }));

  const taskMax = isTasksChart ? Math.max(0, ...data.map((n) => Number(n) || 0)) : 0;
  const taskUpperBound = isTasksChart ? Math.max(8, Math.ceil(taskMax / 2) * 2) : 0;
  const taskTickStep = isTasksChart
    ? (taskUpperBound <= 10 ? 2 : Math.max(2, Math.ceil((taskUpperBound / 4) / 2) * 2))
    : 0;
  const taskTicks = isTasksChart
    ? Array.from({ length: Math.floor(taskUpperBound / taskTickStep) + 1 }, (_, i) => i * taskTickStep)
    : [];

  const CustomDot = (props: any) => {
    const { cx, cy } = props;
    return (
      <circle
        cx={cx}
        cy={cy}
        r={5}
        fill="#17a2b8"
        stroke="none"
      />
    );
  };

  // Custom tick component for multi-line labels in Tasks chart
  const CustomXAxisTick = (props: any) => {
    const { x, y, payload, index, visibleTicksCount } = props;
    const lines = payload.value.split('\n');
    const isLastIndex = index === visibleTicksCount - 1;
    
    // Calculate the distance to next point for grey dot positioning
    const nextPointDistance = visibleTicksCount > 1 ? 75 : 0; // Approximate distance between points
    
    return (
      <g transform={`translate(${x},${y})`}>
        {/* Main dot at data point */}
        <circle cx={0} cy={-15} r={3} fill="#333" />
        
        {/* Small grey dot between points (if not last) */}
        {!isLastIndex && (
          <circle cx={nextPointDistance / 2} cy={-15} r={2} fill="#ccc" />
        )}
        
        {/* Text labels */}
        <text x={0} y={0} dy={5} textAnchor="middle">
          <tspan x="0" dy="0" fill="#333" fontSize={13} fontWeight={600}>{lines[0]}</tspan>
          {lines[1] && <tspan x="0" dy="18" fontSize={11} fontWeight={400} fill="#999">{lines[1]}</tspan>}
        </text>
      </g>
    );
  };

  // Custom tick component for simple single-line labels in Goals chart
  const CustomGoalsXAxisTick = (props: any) => {
    const { x, y, payload, index, visibleTicksCount } = props;
    const isLastIndex = index === visibleTicksCount - 1;
    
    // Calculate the distance to next point for grey dot positioning
    const nextPointDistance = visibleTicksCount > 1 ? 75 : 0;
    
    return (
      <g transform={`translate(${x},${y})`}>
        {/* Main dot at data point */}
        <circle cx={0} cy={-15} r={3} fill="#333" />
        
        {/* Small grey dot between points (if not last) */}
        {!isLastIndex && (
          <circle cx={nextPointDistance / 2} cy={-15} r={2} fill="#ccc" />
        )}
        
        {/* Text label */}
        <text x={0} y={0} dy={5} textAnchor="middle" fill="#333" fontSize={13} fontWeight={600}>
          {payload.value}
        </text>
      </g>
    );
  };

  const yAxisDomain = isTasksChart ? [0, taskUpperBound] : [0, 100];
  const yAxisTicks = isTasksChart ? taskTicks : [0, 25, 50, 75, 100];
  const yAxisFormatter = isTasksChart ? undefined : (value: any) => `${value}%`;
  const tooltipFormatter = isTasksChart ? (value: any) => [value, 'Value'] : (value: any) => [`${value}%`, 'Value'];

  return (
    <div className={Styles.chartContainer}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 10, right: 20, left: -20, bottom: isTasksChart ? 50 : 35 }}
        >
          <CartesianGrid 
            strokeDasharray="0" 
            stroke="#e8e8e8" 
            vertical={false}
            strokeOpacity={0.6}
          />
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={isTasksChart ? <CustomXAxisTick /> : <CustomGoalsXAxisTick />}
            dy={0}
            height={isTasksChart ? 60 : 45}
          />
          <YAxis 
            domain={yAxisDomain}
            ticks={yAxisTicks}
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#333', fontSize: 13, fontWeight: 600 }}
            tickFormatter={yAxisFormatter}
            width={isTasksChart ? 40 : 50}
            dx={-5}
          />
          <Tooltip 
            contentStyle={{
              background: '#fff',
              border: '1px solid #e0e0e0',
              borderRadius: '4px',
              fontSize: '12px'
            }}
            formatter={tooltipFormatter}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#999" 
            strokeWidth={2.5}
            dot={<CustomDot />}
            activeDot={{ r: 7, fill: '#17a2b8', stroke: '#fff', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceLineChart;
