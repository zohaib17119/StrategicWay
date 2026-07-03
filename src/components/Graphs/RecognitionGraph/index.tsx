import { PieChart, Pie, Sector, ResponsiveContainer } from 'recharts';

const renderActiveShape = (props: any) => {

    const { cx, cy, innerRadius, outerRadius, value, name, textColor, borderColor, fontSize } = props;

    return (
        <g>
            <text
                x={cx} y={cy} dy={5} 
                textAnchor="middle"
                fill={textColor === "primary" ? '#1E70A0' : textColor === "secondary" ? '#233849' : textColor === "yellow" ? '#f5a41d' : '#929292'}
                fontSize={fontSize}
            >
                {`${value}%`}
            </text>
            <text
                x={cx} y={cy} dy={25} 
                textAnchor="middle"
                fill={textColor === "primary" ? '#1E70A0' : textColor === "secondary" ? '#233849' : textColor === "yellow" ? '#f5a41d' : '#929292'}
                fontSize={fontSize}
            >
                {name}
            </text>

            <Sector
                cx={cx}
                cy={cy}
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                startAngle={0}
                endAngle={value * 3.6}
                fill={borderColor === "primary" ? '#2394ae' : borderColor === "secondary" ? '#1E70A0' : borderColor === "yellow" ? '#f5a41d' : '#929292'}
            />
            <Sector
                cx={cx}
                cy={cy}
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                startAngle={value * 3.6}
                endAngle={360}
                fill={'#e8eaee'}
            />
        </g>
    );
};


interface IRecognitionGraph {
    percent: number;
    label?: string;
    textColor?: "primary" | "secondary" | "yellow" | "gray"
    borderColor?: "primary" | "secondary" | "yellow" | "gray"
    fontSize?: number;
}

const RecognitionGraph = ({ percent, label = 'Recognition', textColor = 'primary', borderColor = "yellow", fontSize = 18 }: IRecognitionGraph) => {

    const adjustedValue = Math.max(percent, 0.01);

    return (
        <ResponsiveContainer width='100%' height={180}>
            <PieChart width={200} height={180}>
                <Pie
                    activeIndex={0}
                    activeShape={(props) =>
                        renderActiveShape({
                            ...props,
                            value: percent, // Pass the actual value for display purposes
                        })
                    }
                    data={[
                        { 
                            name: label, 
                            value: adjustedValue, // Use adjusted value for rendering
                            textColor, 
                            borderColor, 
                            fontSize 
                        },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={85}
                    dataKey="value"
                />
            </PieChart>
        </ResponsiveContainer>
    );
}

export default RecognitionGraph;