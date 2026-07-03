import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import Styles from './styles.module.scss';

const SalesChart = ({ labels, data, backgroundColor, yAxisTitle, minValue, maxValue, stepSize }) => {
  // Combine labels and data into one array of objects for Recharts
  const chartData = labels.map((label, index) => ({
    name: label,
    value: data[index],
  }));

  const CustomTooltip = ({
    active,
    payload,
  }: {
    active?: boolean;
    payload?: any[];
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className={Styles.tooltip}>
          <p>{`$${payload[0].value}`}</p>
        </div>
      );
    }

    return null;
  };


  return (
    <div className={Styles.bar} style={{ width: '100%' }}>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
          <XAxis dataKey="name" tickLine={false} axisLine={false} />
          <YAxis
            domain={[minValue, maxValue]}
            interval="preserveStartEnd"
            tickFormatter={(value) => `$${value / 1000}`}
            tick={{ fontSize: 12 }}
            label={{
              value: yAxisTitle,
              angle: -90,
              position: 'insideLeft',
              offset: 10,
            }}
            tickMargin={10}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="value" fill={backgroundColor} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesChart;
