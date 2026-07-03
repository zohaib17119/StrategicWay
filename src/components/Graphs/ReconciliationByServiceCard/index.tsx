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

interface IReconciliationByServiceGraph {
    customizedDots?: boolean;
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

const CustomTooltip = ({ active, payload, label }: TooltipProps<any, any>) => {
    if (active && payload && payload.length) {
        return (
            <div className="custom-tooltip">
                <p className="label">{`${label}`}</p>
                {payload.map((entry, index) => {
                    let name = entry.name;
                    if (entry.name === 'count') name = 'Completed';
                    if (entry.name === 'count1') name = 'Pending';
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
                            <p style={{ color: "#fff" }}>{`${name}: ${entry.value}`}</p>
                        </div>
                    );
                })}
            </div>
        );
    }

    return null;
};

const ReconciliationByServiceGraph = ({
    customizedDots = true,
    data,
    height = 280,
    unit = "%",
    twoLines = true,
}: IReconciliationByServiceGraph) => {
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
                                        <title>{props.payload.value}</title> 
                                        <text
                                            fontSize={14}
                                            fontWeight={500}
                                            fill="#000"
                                            strokeWidth={0}
                                            textAnchor="end"
                                            dy={20} 
                                            dx={20}
                                        >
                                            {props.payload.value.length > 8
                                                ? `${props.payload.value.substring(0, 3)}...` 
                                                : props.payload.value}
                                        </text>
                                    </g>
                                )}
                            />
                            <YAxis
                                fontSize={14}
                                strokeWidth={0}
                                dx={-5}
                                dy={-4}
                                domain={[0, 10000]}
                                ticks={[0, 2500, 5000, 7500, 10000]}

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
                                dataKey="count"
                                stroke="#2394AE"
                                fill="#2394AE"
                                strokeWidth={2.5}
                                dot={customizedDots ? <circle cx={0} cy={0} r={5} stroke="#2394AE" strokeWidth={2} fill="#2394AE" /> : { stroke: "#2394AE", strokeWidth: 2 }}
                                isAnimationActive={false}
                            />

                            {twoLines && (
                                <Line
                                    type="monotone"
                                    dataKey="count1"
                                    stroke="#F5A41D"
                                    fill="#F5A41D"
                                    strokeWidth={2}
                                    dot={customizedDots ? <circle cx={0} cy={0} r={5} stroke="#F5A41D" strokeWidth={2} fill="#F5A41D" /> : { stroke: "#F5A41D", strokeWidth: 2 }}
                                    isAnimationActive={false}
                                />
                            )}

                            {data.map((entry, index) => (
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

            </div>
        </div>
    );
};

export default ReconciliationByServiceGraph;