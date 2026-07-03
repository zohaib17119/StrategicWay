/* eslint-disable @typescript-eslint/no-explicit-any */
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

interface ICultureScorecard {
  customizedDots?: boolean;
  CustomizedDotColors?: any;
  data: GoalsData[];
  height?: number;
  unit?: string;
  twoLines?: boolean;
}

interface GoalsData {
  name: string | number;
  count: number;
  count1?: number;
}

const CustomizedDot = (props: any) => {
  const { cx, cy, index } = props;

  if (index % 3 == 0) {
    return (
      <circle
        cx={cx}
        cy={cy}
        r={5}
        stroke="#bf161f"
        strokeWidth={2}
        fill="#bf161f"
      />
    );
  }
  if (index % 3 == 1) {
    return (
      <circle
        cx={cx}
        cy={cy}
        r={5}
        stroke="#f5a41d"
        strokeWidth={2}
        fill="#f5a41d"
      />
    );
  }
  if (index % 3 == 2) {
    return (
      <circle
        cx={cx}
        cy={cy}
        r={5}
        stroke="#2394ae"
        strokeWidth={2}
        fill="#2394ae"
      />
    );
  }
  return (
    <circle
      cx={cx}
      cy={cy}
      r={5}
      stroke="#bf161f"
      strokeWidth={2}
      fill="#bf161f"
    />
  );
};


const ViewPageGraph = ({
  customizedDots = true,
  CustomizedDotColors,
  data,
  height = 170,
  unit = "%",
  twoLines = false,
}: ICultureScorecard) => {
  const formatYAxis = (tickItem: number): string => {
    if (tickItem >= 1000 && unit === "k") {
      return (tickItem / 1000) + unit;
    }
    if (tickItem >= 1 && unit === "min") {
      return tickItem.toString() + unit;
    }
    return tickItem.toString();
  };
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div>
      <div style={{ width: "100%" }}>
        <ResponsiveContainer
          width="100%"
          height={height}
          className={data?.length === 0 ? 'd-flex justify-content-center align-items-center' : ''}
        >
          {data && data?.length > 0 ? (
            <LineChart
              width={500}
              height={100}
              data={data}
              syncId="anyId"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              margin={{
              }}
            >
              <CartesianGrid
                strokeDasharray="1"
                strokeWidth={0.8}
                className="qambar-CartesianGrid"
              />
              <XAxis
                dataKey="date"
                fontSize={10}
                fontWeight={600}
                fill="#000"
                strokeWidth={0}
                stroke="#000"
                dx={5}
                dy={10} // Decrease this value to move labels closer to the dots
                angle={0} // Rotate label by 60 degrees
                textAnchor="end" // Anchor the text at the end
              />
              <YAxis
                fontSize={18}
                strokeWidth={0}
                dx={-5}
                tickCount={3}
                tickFormatter={formatYAxis}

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
                fill={CustomizedDotColors ? CustomizedDotColors : '#bf161f'}
                strokeWidth={2.5}
                dot={
                  customizedDots ? (
                    <CustomizedDot />
                  ) : (
                    { stroke: CustomizedDotColors ? CustomizedDotColors : 'red', strokeWidth: 2 }
                  )
                }
                isAnimationActive={false} // Disable line animation
              />
              {twoLines === true ? (
                <Line
                  type="monotone"
                  dataKey="count1"
                  stroke="gray"
                  fill={CustomizedDotColors ? CustomizedDotColors : '#bf161f'}
                  strokeWidth={2}
                  dot={
                    customizedDots ? (
                      <CustomizedDot />
                    ) : (
                      { stroke: CustomizedDotColors ? CustomizedDotColors : 'red', strokeWidth: 2 }
                    )
                  }
                  isAnimationActive={false} // Disable line animation
                />
              ) : (
                ""
              )}
            </LineChart>
          ) : (
            <div className="d-flex justify-content-center align-items-center">
              No data to display
            </div>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ViewPageGraph;
