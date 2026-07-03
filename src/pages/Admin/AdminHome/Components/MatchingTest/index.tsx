import { PieChart, Pie, Cell } from "recharts";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";

const MatchingTest = ({ matchRate, arIssues, apIssues }) => {
    const total = matchRate + arIssues + apIssues;
    const remaining = total < 100 ? 100 - total : 0; // Calculate the remaining percentage

    const data = [
        { name: "AR Issues", value: arIssues, color: "#F4A51C" }, // Orange
        { name: "AP Issues", value: apIssues, color: "#000000" }, // Black
        { name: "Matched", value: matchRate, color: "#2394ae" }, // Blue
    ];

    // Add the remaining portion with a neutral color
    if (remaining > 0) {
        data.push({ name: "Neutral", value: remaining, color: "#E0E0E0" }); // Light Gray
    }

    return (
        <div className={`${Styles.matchingTest} relative flex flex-col items-center`}>
            <PieChart width={250} height={250}>
                <Pie
                    data={data}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    startAngle={240}
                    endAngle={-60}
                    innerRadius={70}
                    outerRadius={110}
                >
                    {data?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Pie>
            </PieChart>
            {/* Centered Match Rate Text */}
            <div className={`${Styles.matchRate} absolute flex flex-col items-center justify-center`}>
                <Heading label={`${matchRate || 0}%`} className="text-sm" variant="heading2" />
                <p>Match Rate</p>
            </div>
        </div>
    );
};
export default MatchingTest;

