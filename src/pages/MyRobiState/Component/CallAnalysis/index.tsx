import { Row, Col } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import global from "src/global.module.scss";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// Data for Pie Charts
const reasonCallEndedData = [
  { name: "Group A", value: 31 },
  { name: "Group B", value: 35 },
  { name: "Group C", value: 25 },
  { name: "Group D", value: 91 },
];

const avgCallDurationData = [
  { name: "Group A", value: 43 },
  { name: "Group B", value: 13 },
  { name: "Group C", value: 34 },
  { name: "Group D", value: 67 },
];

// Colors for the charts
const COLORS = ["#F5A41D", "#2394AE", "#1E70A0", "#233849"];

// Reusable Pie Chart Component
const PieChartComponent = ({ data, title, subtitle }) => {
  const renderCustomizedLabel = ({ cx, cy, midAngle, outerRadius, percent, index }) => {
    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 20;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <g>
        <text
          x={x}
          y={y - 6}
          fill="black"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={12}
          fontWeight="bold"
        >
          {data[index].value}
        </text>
        <text
          x={x}
          y={y + 8}
          fill="gray"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={10}
        >
          {`${(percent * 100).toFixed(1)}%`}
        </text>
      </g>
    );
  };

  return (
    <Col md={12} lg={6} className={`${global.cardboxshadowqa} mt-3`}>
      <Heading label={title} variant="heading4" customClasses="p-0 f20" />
      <Heading label={subtitle} variant="heading3" customClasses="p-0 f20 c-gray graphik-reg-i" />
      <ResponsiveContainer height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={100}
            outerRadius={110}
            paddingAngle={0}
            dataKey="value"
            label={renderCustomizedLabel}
            labelLine={false}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </Col>
  );
};

const CallAnalysis = () => {
  return (
    <Row className="d-flex justify-content-between">
      <PieChartComponent
        data={reasonCallEndedData}
        title="Reason Call Ended"
        subtitle="Calls aggregated by reason of why the call ended or completed"
      />
      <PieChartComponent
        data={avgCallDurationData}
        title="Average Call Duration By Assistant"
        subtitle="Average call duration by assistant in minutes"
      />
    </Row>
  );
};

export default CallAnalysis;
