export const updateSurveyJsonData = (jsonData: any, transmissionName: string, transmissionDescription: string) => {
    if (!jsonData) return null;
    
    return {
        ...jsonData,
        title: transmissionName || jsonData.title,
        description: transmissionDescription || jsonData.description
    };
};