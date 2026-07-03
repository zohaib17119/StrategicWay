
export interface ILearningAI {
    [key: string]: any
}

export interface ICreateCourse {
    moduleTitle: string,
    assigneeUserIds: string[],
    assigneeDepartmentIds: string[],
    assigneeRoleIds: string[],
    courseDescription: string,
    voice: string,
    language: string,
    systemPrompt: string,
    knowledgeBase: string[],
    knowledgeBaseURL: string,
    avatarId: string,
    isActive: true,
    createdBy: string,
    businessId: string
}


export interface ICourseID{
    courseId: string
}
export interface IAssigneeNotes{
    assigneeId: string,
    notes: string
}