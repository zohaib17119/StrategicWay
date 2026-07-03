import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
  ReferenceDot,
} from "recharts";

interface IDiscrepencyScorecard {
  customizedDots?: boolean;
  data: GoalsData[];
  height?: number;
  unit?: string;
  twoLines?: boolean;
  threeLines?: boolean;
  customLimit?: boolean;
}

interface GoalsData {
  name: string | number;
  match_per: number;
  disc_per?: number;
  count2?: number; // Added third data key
}

const CustomTooltip = ({ active, payload, label }: TooltipProps<any, any>) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="label">{`Date: ${label}`}</p>
        {payload?.map((entry, index) => {
          let name = entry.name;
          if (entry.name === 'match_per') name = 'Matched';
          if (entry.name === 'disc_per') name = 'AP Discrepancies';
          if (entry.name === 'count2') name = 'AR Discrepancies';
          return (
            <div
              key={`item-${index}`}
              style={{
                backgroundColor: entry.color,
                padding: "5px",
                margin: "5px 0",
                borderRadius: "5px",
              }}
            >
              <p style={{ color: "#fff" }}>{`${name}: ${entry.value.toFixed(2)}`}</p>
            </div>
          );
        })}
      </div>
    );
  }

  return null;
};

const DiscrepencyScorecard = ({
  customizedDots = true,
  data,
  height = 280,
  unit = "%",
  twoLines = true,
  threeLines = true,
  customLimit = false,
}: IDiscrepencyScorecard) => {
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
                    {props.payload.value.toString().split("\n")?.map((word, index) => (
                      <text
                        style={{ margin: "10px 10px 10px 10px" }}
                        fontSize={14}
                        height={100}
                        fontWeight={500}
                        fill="#000"
                        strokeWidth={0}
                        key={index}
                        x={0}
                        y={index * 20}
                        dy={15}
                        textAnchor="middle"
                      >
                        {word}
                      </text>
                    ))}
                  </g>
                )}
              />
              <YAxis
                fontSize={14}
                unit={unit}
                strokeWidth={0}
                dx={-5}
                dy={-4}
                domain={[0, 100]}
              />
              {showTooltip && (
                <Tooltip
                  content={<CustomTooltip />}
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
                dataKey="match_per"
                stroke="#2394AE" // Light blue color
                fill="#2394AE"
                strokeWidth={2.5}
                dot={customizedDots ? <circle cx={0} cy={0} r={5} stroke="#2394AE" strokeWidth={2} fill="#2394AE" /> : { stroke: "#2394AE", strokeWidth: 2 }}
                isAnimationActive={false}
              />

              {twoLines && (
                <Line
                  type="monotone"
                  dataKey="disc_per"
                  stroke="#233849" // Red color
                  fill="#233849"
                  strokeWidth={2}
                  dot={customizedDots ? <circle cx={0} cy={0} r={5} stroke="#233849" strokeWidth={2} fill="#233849" /> : { stroke: "#233849", strokeWidth: 2 }}
                  isAnimationActive={false}
                />
              )}
              {threeLines && (
                <Line
                  type="monotone"
                  dataKey="count2"
                  stroke="#F5A41D" // Yellow color
                  fill="#F5A41D"
                  strokeWidth={2}
                  dot={customizedDots ? <circle cx={0} cy={0} r={5} stroke="#F5A41D" strokeWidth={2} fill="#F5A41D" /> : { stroke: "#F5A41D", strokeWidth: 2 }}
                  isAnimationActive={false}
                />
              )}

              {data?.map((entry, index) => (
                <ReferenceDot
                  key={`dot-${index}`}
                  x={entry.name}
                  y={0}
                  r={5}
                  fill="#000"
                  stroke="#000"
                  isFront={false}
                />
              ))}
            </LineChart>
          ) : (
            <div className="d-flex justify-content-center align-items-center">No data to display</div>
          )}
        </ResponsiveContainer>
        <div style={{ display: 'flex', justifyContent: 'center',gap:"20px", marginTop: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginRight: '15px' }}>
            <div style={{ width: '10px', height: '10px', backgroundColor: '#233849', borderRadius: '50%' }}></div>
            <span style={{ marginLeft: '5px' }}>AP Discrepancies</span>
          </div> 
          <div style={{ display: 'flex', alignItems: 'center', marginRight: '15px' }}>
            <div style={{ width: '10px', height: '10px', backgroundColor: '#2394AE', borderRadius: '50%' }}></div>
            <span style={{ marginLeft: '5px' }}>Matched</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscrepencyScorecard;