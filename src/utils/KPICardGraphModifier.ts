enum NameMapping {
    understandingneeds = "Understanding\nNeeds",
    repeatuselikelihood = "Repeat Use\nLikelihood",
    communicationskills = "Communication",
    overallsatisfaction = "Overall\nSatisfaction",
}

export const transformKpisToScorecardData = (kpis) => {
    if (!Array.isArray(kpis)) return [];

    return kpis.map((item) => {
        const nameWithSpaces = NameMapping[item.kpiName] || item.kpiName;
        return { name: nameWithSpaces, count: item?.score?.toFixed(2) };
    });
};