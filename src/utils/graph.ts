
const formatGoalGraphData = (arr: any[]) => {
    const data = []

    if (!arr) return []

    arr.forEach((elem, index) => {
        data.push({
            name: (++index).toString(),
            count: elem.percentage,
        })
    })

    return data
}

const formatSurveyGraphData = (arr: any[]) => {
    const data = []

    if (!arr) return []

    arr.forEach((elem, index) => {
        data.push({
            name: (++index).toString(),
            count: elem.completedPercentage,
        })
    })

    return data
}

const formatHomeSurveyGraphData = (arr: any[]) => {
    const data = []

    if (!arr) return []

    arr.forEach((elem, index) => {
        data.push({
            name: (++index).toString(),
            count: elem.percentage,
        })
    })

    return data
}

const formatCampaignGraphData = (data: any[]) => {
    if (!data || data.length === 0) { return []; }
    const groupedData: Record<string, Record<string, number>> = {};

    data?.forEach(item => {
        const date = new Date(item.month);
        const dateKey = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
        if (!groupedData[dateKey]) {
            groupedData[dateKey] = { click: 0, conversion: 0, impression: 0 };
        }
        groupedData[dateKey].click += item.click;
        groupedData[dateKey].conversion += item.conversion;
        groupedData[dateKey].impression += item.impression;
    });

    const result = Object.keys(groupedData).map(dateKey => {
        const counts = groupedData[dateKey];
        const sortedCounts = Object.entries(counts)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 4);

        const [year, month, day] = dateKey.split('-');
        const formattedDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day)).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

        return {
            Monthdate: formattedDate,
            product1Count: sortedCounts[0]?.count || 0,
            product2Count: sortedCounts[1]?.count || 0,
            product3Count: sortedCounts[2]?.count || 0,
            product4Count: sortedCounts[3]?.count || 0,
        };
    });

    // Sort results by date
    result.sort((a, b) => new Date(a?.Monthdate).getTime() - new Date(b?.Monthdate).getTime());

    // Ensure at least 4 unique dates are present
    while (result.length < 4) {
        const lastDate = new Date(result[result.length - 1]?.Monthdate);
        lastDate.setDate(lastDate.getDate() + 1);
        const formattedDate = lastDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

        result.push({
            Monthdate: formattedDate,
            product1Count: 0,
            product2Count: 0,
            product3Count: 0,
            product4Count: 0,
        });
    }

    return result;
}

export { formatGoalGraphData , formatSurveyGraphData , formatHomeSurveyGraphData , formatCampaignGraphData}