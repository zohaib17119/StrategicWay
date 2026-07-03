import React from "react";
import './style.css';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Dot,
} from "recharts";

const colors = {
  categoryA: "#2394ae",
  categoryB: "#1e70a0",
  categoryC: "#000",
};

const CustomizedDot = (props) => {
  const { cx, cy, stroke } = props;
  return (
    <Dot cx={cx} cy={cy} r={5} fill={stroke} stroke={stroke} strokeWidth={2} />
  );
};

const CustomXAxisTick = ({ x, y }) => (
  <circle cx={x} cy={y + 15} r={3} fill="#000" stroke="#000" strokeWidth={1} />
  
);

const CultureScoreCard = ({ data }) => {
  return (
    <div style={{ width: "100%", height: "100%", backgroundColor: "transparent" }} className="workChart">
      {/* Legend placed above the chart */}
      <div className="categories">
        <div
          style={{
            display: 'flex',
            alignItems: 'end',
            gap: "0",
            flexDirection: 'column',
            justifyContent: "end",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: colors.categoryA,
              }}
            />
            <span>Category A</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: colors.categoryB,
              }}
            />
            <span>Category B</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: colors.categoryC,
              }}
            />
            <span>Category C</span>
          </div>
        </div>
      </div>

      {/* LineChart */}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 30 }}
        >
          <XAxis
            axisLine={{ stroke: "#000" }}
            tick={<CustomXAxisTick x={undefined} y={undefined} />}
            tickSize={0}
            interval={0}
            height={40}
          />
          <YAxis
            fontSize={14}
            unit="%"
            stroke="#000"
            domain={[0, 100]}
            ticks={[0, 50, 100]}
            width={50}
          />
          <Tooltip
            wrapperStyle={{
              backgroundColor: "#fff",
              border: "1px solid #ddd",
              borderRadius: "4px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
            formatter={(value) => `${value}%`}
          />
          <Line
            type="monotone"
            dataKey="categoryA"
            stroke={colors.categoryA}
            strokeWidth={2}
            dot={<CustomizedDot stroke={colors.categoryA} />}
          />
          <Line
            type="monotone"
            dataKey="categoryB"
            stroke={colors.categoryB}
            strokeWidth={2}
            dot={<CustomizedDot stroke={colors.categoryB} />}
          />
          <Line
            type="monotone"
            dataKey="categoryC"
            stroke={colors.categoryC}
            strokeWidth={2}
            dot={<CustomizedDot stroke={colors.categoryC} />}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CultureScoreCard;