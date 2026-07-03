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
  customLimit?: boolean;
  showDetails?: boolean;
  detaailNum?: string;
}

interface GoalsData {
  detaailNum: any;
  name: string | number;
  count: number;
  count1?: number;
}

const CustomizedDot = (props: any) => {
  const { cx, cy, value } = props;

  return <circle cx={cx} cy={cy} r={5} stroke={handleGoalStatusColor(value)} strokeWidth={1} fill={handleGoalStatusColor(value)} />
};

const EngangementByPlatform = ({
  customizedDots = true,
  data,
  height = 280,
  unit = "%",
  twoLines = false,
  customLimit = false,
  showDetails = false,
  detaailNum,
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
                top: 30,
                right: 20,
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
                tick={(props) => {
                  const { x, y, payload, index } = props;
                  const platformName = payload.value;
                  const detailNum = data[index]?.detaailNum;

                  return (
                    <g transform={`translate(${x},${y})`}>
                      <text
                      className="graphik-reg f14"
                        fill="#000"
                        textAnchor="middle"
                        dy={24}
                      >
                        {platformName}
                      </text>
                      {showDetails && detailNum && (
                        <text
                          fontSize={12}
                          fontWeight={400}
                          fill="gray"
                          textAnchor="middle"
                          dy={40}
                          fontStyle="italic"
                        >
                          {detailNum}
                        </text>
                      )}
                    </g>
                  );
                }}
              />

              <YAxis
                fontSize={14}
                strokeWidth={0}
                dx={-10}
                dy={-4}
                domain={customLimit ? [-50, 50] : [0, 100]}
                unit="K"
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
                  isAnimationActive={true}
                />
              )}

              <Line
                type="monotone"
                dataKey="count"
                stroke="gray"
                fill="#bf161f"
                strokeWidth={1}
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

export default EngangementByPlatform;
