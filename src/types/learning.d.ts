export interface ILearning {
    [key: string]: any
}
export interface ILearningTemplate {
    title: string;
    description: string;
    survey: string;
    surveyCategoryId: string | { _id: string, name: string };
}
export interface ILearningTemplateWithCategories {
    _id: string;
    surveyCategory: string;
    surveys: { title: string, description: string, survey: string, _id: string }[];
}
export interface ILearningCategory {
    _id: string;
    name: string
}
export interface ILearningCategoryWithCourses {
    _id: string;
    name: string
    courses: [{ _id: string, title: string }]
}
export interface ILearningTransmission {
    name: string,
    userIds: string[],
    surveyTemplateId: string
    completedPercentage?: number
}
export interface ILearningResponse {
    _id: string
    questions: { name: string, answer: string }[],
    status: string,
    surveyTemplateId: { title: string, description: string, status: string, survey: string }
}
export interface ILearningReport {
    _id: string
    surveyTemplateId: { title: string, description: string, status: string, survey: string }
    questions: { name: string, answer: string }[],
    surveyCategoryId: string,
    businessId: string,
    createdBy: string,
    updatedBy: string,
    isDeleted: boolean,
    createdAt: string,
    updatedAt: string,
}


export interface IReport {
    [key: string]: string
}

export interface ILearningReport {
    _id: string,
    survey: string,
    survey_report: IReport[]
}
