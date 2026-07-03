export interface ISurvey {
    [key: string]: any
}
export interface ISurveyTemplate {
    title: string;
    description: string;
    survey: string;
    surveyCategoryId: string | { _id: string, name: string };
}
export interface ISurveyTemplateWithCategories {
    _id: string;
    surveyCategory: string;
    surveys: { title: string, description: string, survey: string, _id: string }[];
}
export interface ISurveyCategory {
    _id: string;
    name: string
}
export interface ISurveyCategoryWithTemplates {
    _id: string;
    name: string;
    surveyTemplates: [{ _id: string, title: string }]
}
export interface ISurveyTransmission {
    name: string,
    userIds: string[],
    surveyTemplateId: string
    completedPercentage?: number
    surveyTransmissionIsArchived? : boolean
}
export interface ISurveyResponse {
    _id: string
    questions: { name: string, answer: string }[],
    status: string,
    surveyTemplateId: { title: string, description: string, status: string, survey: string }
    surveyTransmissionId?: {
        name: string,
        description?: string
    },
    businessId: string,
    createdBy: string,
    updatedBy: string,
    isDeleted: boolean,
    createdAt: string,
    updatedAt: string,
}
export interface ISurveyReport {
    _id: string
    surveyTemplateId: { title: string, description: string, status: string, survey: string }
    surveyTransmissionId?: {
        name: string,
        description?: string
    },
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

export interface ISurveyReport {
    _id: string,
    survey: string,
    survey_report: IReport[]
}