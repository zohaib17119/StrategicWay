import { Row } from 'react-bootstrap';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip as RechartsTooltip } from 'recharts';
import Heading from 'src/components/common/Heading';
import { weekNumberToMonth } from 'src/utils/weekNumToMonthName';
import { addMissingTimeframes, getStartAndEndDateOfWeek } from 'src/utils/missingDataIncluded';

interface ProductStatistics {
    count: number;
    month: string;
    sku?: string;
    name?: string;
}

interface ProcessedData {
    dateLabel: string;
    counts: number[];
}


const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="custom-tooltip" style={{ backgroundColor: '#fff', padding: '10px', border: '1px solid #ccc' }}>
                <p className="label">{`Date: ${label}`}</p>
                <p className="label">{`Counts:`}</p>
                {payload.map((entry, index) => (
                    <p key={`item-${index}`} style={{ color: entry.color }}>{`${entry.value}`}</p>
                ))}
            </div>
        );
    }
    return null;
};

const detectGranularity = (data: ProductStatistics[]): string => {
    const dateStrings = data.map(d => d.month);
    if (dateStrings.some(d => d.includes('-'))) {
        if (dateStrings.some(d => d.split('-').length === 3)) {
            return 'weekly';
        }
        return 'yearly';
    } else if (dateStrings.some(d => d.length === 2)) {
        return 'monthly';
    }
};

const processData = (data: any): ProcessedData[] => {
    const granularity = detectGranularity(data);
    const groupedData: Record<string, number[]> = {};
    data.forEach(item => {
        let dateKey: string;
        if (granularity === 'yearly') {
            const date = new Date(item.month);

            dateKey = `${date.getFullYear()}-${date.getMonth() + 1}`;
        } else if (granularity === 'monthly') {
            dateKey = item.month; // For monthly data, month is a string like '22', '23', etc.
        } else {
            const Weekdate = new Date(item.month.includes('-') ? item.month : `${item.month}-01`);
            dateKey = `${Weekdate.getFullYear()}-${Weekdate.getMonth() + 1}-${Weekdate.getDate()}`;
        }

        if (!groupedData[dateKey]) {
            groupedData[dateKey] = [];
        }
        groupedData[dateKey].push(item.count);
    });

    let monthName = weekNumberToMonth(Object.keys(groupedData)[1])
    const result = Object.keys(groupedData).map(dateKey => {
        const counts = groupedData[dateKey].sort((a, b) => b - a);
        let dateLabel: string;

        if (granularity === 'yearly') {
            const [year, month] = dateKey.split('-');
            dateLabel = new Date(parseInt(year), parseInt(month) - 1).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
        } else if (granularity === 'monthly') {
            let startEndDate = getStartAndEndDateOfWeek(dateKey, monthName)
            dateLabel = `(${startEndDate.startDate.split('-')[1]}/${startEndDate.startDate.split('-')[2]} - ${startEndDate.startDate.split('-')[1]}/${startEndDate.endDate.split('-')[2]}) `;
        } else {
            const [year, month, day] = dateKey.split('-');
            dateLabel = `${month}/${day}/${year}`;
        }

        return {
            dateLabel: dateLabel,
            counts: counts,
        };
    });

    // Sort data by date
    result.sort((a, b) => new Date(a.dateLabel).getTime() - new Date(b.dateLabel).getTime());

    if (granularity === 'weekly') {
        const last7Days = result.slice(-7);
        return last7Days;
    }
    if (granularity === 'monthly') {
        const last4Weeks = result.slice(-5);
        return last4Weeks;
    }
    if (granularity === 'yearly') {
        const last12Months = result.slice(-12);
        return last12Months;
    }

    return result;
};

const ConversationLogGraph = ({ productStatistics, displayDate, mode }) => {
    const result = addMissingTimeframes(productStatistics.data.lineChart, displayDate.fromDate, displayDate.toDate, mode);
    const colors = ["#2394ae", "#f5a41d", "#000000", "#bf161f"];
    const chartData = processData(result as ProductStatistics[]);
    const formatYAxis = (tickItem: number): string => {
        if (tickItem >= 1000) {
            return (tickItem / 1000) + "k";
        }

        return tickItem.toString();
    };
    return (
        <Row>
            <div style={{ marginLeft: "20px" }}>
                <Heading label="Log" variant="heading5" className="f18  mb-4" style={{ marginLeft: '15px' }} />
            </div>
            <ResponsiveContainer width="100%" height={250} className={chartData.length === 0 ? 'd-flex justify-content-center align-items-center' : ''}>
                {chartData.length > 0 ? (
                    <AreaChart width={750} height={250} data={chartData} margin={{ top: 10, right: 20, left: 20, bottom: 0 }}>
                        <defs>
                            {colors.map((color, index) => (
                                <linearGradient key={index} id={`color${index}`} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={color} stopOpacity={0.1} />
                                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                                </linearGradient>
                            ))}
                        </defs>
                        <XAxis dataKey="dateLabel" fontSize={16} dx={30} dy={2} />

                        <YAxis tickFormatter={formatYAxis} />
                        <CartesianGrid strokeDasharray="3 3" />
                        <RechartsTooltip content={<CustomTooltip active={undefined} payload={undefined} label={undefined} />} />
                        {Array.from({ length: 4 }, (_, i) => (
                            <Area
                                key={i}
                                type="monotone"
                                dataKey={`counts[${i}]`}
                                stroke={colors[i]}
                                fillOpacity={1}
                                fill={`url(#color${i})`}
                                dot={{ r: 8, fill: colors[i], stroke: colors[i] }}
                                activeDot={{ r: 9, fill: colors[i], stroke: colors[i] }}
                            />
                        ))}
                    </AreaChart>
                ) : (
                    <Heading label="No data found" variant="heading5" className="f18 graphik-reg mb-4" />
                )}
            </ResponsiveContainer>
        </Row>
    );
};

export default ConversationLogGraph;
