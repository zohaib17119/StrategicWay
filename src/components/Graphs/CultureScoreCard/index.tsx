import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { handleGoalStatusColor } from "src/business/Goals";

 interface ICultureScorecard {
  customizedDots?: boolean;
  data: GoalsData[];
  height?: number;
  unit?: string;
  twoLines?: boolean;
  customLimit?: boolean
}

interface GoalsData {
  name: string | number;
  count: number;
  count1?: number;
}

const CustomizedDot = (props: any) => {
  const { cx, cy, index, value } = props;

  return <circle cx={cx} cy={cy} r={5} stroke={handleGoalStatusColor(value)} strokeWidth={2} fill={handleGoalStatusColor(value)} />
};

const CultureScoreCard = ({
  customizedDots = true,
  data,
  height = 280,
  unit = "%",
  twoLines = false,
  customLimit = false,
}: ICultureScorecard) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div>
      <div style={{ width: "100%" }}>
        <ResponsiveContainer
          width="100%"
          height={height}
          className={data?.length === 0 ? "d-flex justify-content-center align-items-center" : ""}
        >
          {data && data?.length > 0 ? (
            <LineChart
              width={500}
              height={height}
              data={data}
              syncId="anyId"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              margin={{
                top: 10,
                right: 30,
                left: 0,
                bottom: 20,
              }}
            >
              <CartesianGrid
                strokeDasharray="1"
                strokeWidth={0.8}
                className="qambar-CartesianGrid"
              />
              <XAxis
                dataKey="name"
                strokeWidth={0}
                stroke="#000"

                tick={(props) => (
                  <g transform={`translate(${props.x},${props.y})`}>
                    {props.payload.value.toString().split("\n").map((word, index) => (
                      <text style={{ margin: "10px 10px 10px 10px" }} fontSize={14} height={100} fontWeight={500} fill="#000" strokeWidth={0} key={index} x={0} y={index * 20} dy={15} textAnchor="middle">
                        {word}
                      </text>
                    ))}
                  </g>
                )}
              />
              <YAxis fontSize={14} unit={unit} strokeWidth={0} dx={-5} dy={-4}
                domain={customLimit ? [-50, 50] : [0, 100]}
              />
              {showTooltip && (
                <Tooltip
                  wrapperStyle={{
                    background: "none",
                    border: "none",
                    outline: "none",
                  }}
                  labelStyle={{ display: "none" }}
                  itemStyle={{ color: "#fff", fontSize: "12px" }}
                  label={0}
                  wrapperClassName="scorecard-graph-tooltip"
                  isAnimationActive={true} // Disable tooltip animation
                />
              )}

              <Line
                type="monotone"
                dataKey="count"
                stroke="gray"
                fill="#bf161f"
                strokeWidth={2.5}
                dot={customizedDots ? <CustomizedDot /> : { stroke: "green", strokeWidth: 2 }}
                isAnimationActive={false} // Disable line animation
              />

              {twoLines === true && (
                <Line
                  type="monotone"
                  dataKey="count1"
                  stroke="gray"
                  fill="#bf161f"
                  strokeWidth={2}
                  dot={customizedDots ? <CustomizedDot /> : { stroke: "red", strokeWidth: 2 }}
                  isAnimationActive={false} // Disable line animation
                />
              )}
            </LineChart>
          ) : (
            <div className="d-flex justify-content-center align-items-center">No data to display</div>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CultureScoreCard;
