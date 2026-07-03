import { useState } from 'react';
import {  Row, Tooltip } from "react-bootstrap";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";



const CampaignGraphCard = ({
  chartData = [],
  
}) => {
  const [chartInfo,setChartInfo] = useState(chartData);
  return (
    <Row>
      <ResponsiveContainer
        width="100%"
        height={250}
        className={
          chartInfo.length === 0
            ? "d-flex justify-content-center align-items-center"
            : ""
        }
      >
        <AreaChart
          width={750}
          height={250}
          data={chartInfo}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8884d8" stopOpacity={0.1} />
              <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.1} />
              <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorTv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ffc658" stopOpacity={0.1} />
              <stop offset="95%" stopColor="#ffc658" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorWv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a5686b94" stopOpacity={0.1} />
              <stop offset="95%" stopColor="#a5686b94" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="Monthdate" />
          <YAxis />
          <CartesianGrid strokeDasharray="3 3" />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="product1Count"
            stroke="#2394ae"
            fillOpacity={1}
            fill="url(#colorUv)"
            dot={{ r: 8, fill: "#2394ae", stroke: "#2394ae" }}
            activeDot={{ r: 9, fill: "#2394ae", stroke: "#2394ae" }}
          />
          <Area
            type="monotone"
            dataKey="product2Count"
            stroke="#f5a41d"
            fillOpacity={1}
            fill="url(#colorPv)"
            dot={{ r: 8, fill: "#f5a41d", stroke: "#f5a41d" }}
            activeDot={{ r: 9, fill: "#f5a41d", stroke: "#f5a41d" }}
          />
          <Area
            type="monotone"
            dataKey="product3Count"
            stroke="#000"
            fillOpacity={1}
            fill="url(#colorTv)"
            dot={{ r: 8, fill: "#000", stroke: "#000" }}
            activeDot={{ r: 9, fill: "#000", stroke: "#000" }}
          />
          <Area
            type="monotone"
            dataKey="product4Count"
            stroke="#bf161f"
            fillOpacity={1}
            fill="url(#colorWv)"
            dot={{ r: 8, fill: "#bf161f", stroke: "#bf161f" }}
            activeDot={{ r: 9, fill: "#bf161f", stroke: "#bf161f" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Row>
  );
};

export default CampaignGraphCard;
