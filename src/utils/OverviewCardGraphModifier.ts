const transformArrayToGraphDS = (selectedArray) => {
    return selectedArray.map(item => ({
        name: item?.jobLevel || item?.tenureBracket || item?.satisfactionLevel || item?.performanceLevel || "N/A",
        count: item?.percentage || 0,
    }));
};

export const getScorecardData = (scorecard, category, subCategory) => {
    if (!scorecard) return [];

    if (category === "all") {
        if (subCategory === "women") {
            return [{ name: "Women", count: scorecard.women_per }];
        } else if (subCategory === "poc") {
            return [{ name: "POC", count: scorecard.poc_per }];
        } else {
            return [
                { name: "Diverse", count: scorecard.diverse_per },
                { name: "Men", count: scorecard.men_per },
                { name: "POC", count: scorecard.poc_per },
                { name: "White", count: scorecard.white_per },
                { name: "Women", count: scorecard.women_per },
            ];
        }
    }

    const categoryMapping = {
        job_level: scorecard.jobLevel,
        satisfication: scorecard.satisfactionLevel,
        tenure: scorecard.tenureBracket,
        performance: scorecard.performanceLevel,
    };

    return transformArrayToGraphDS(categoryMapping[category] || []);
};
