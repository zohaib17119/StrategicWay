import { IUser } from "./auth"

interface IAssignee {
    _id: string,
    user: IUser
}

interface IPerformanceGoal {
    _id: string,
    title: string
    description: string
    dueDate: string
    status: string
    businessGoalId: string
    type: "ORGANIZATION" | "EMPLOYEE"
}

interface IParticipants {
    first_name: string,
    last_name: string,
    profilePicUrl: string,
    type: string,
    _id: string
}

export interface ITask {
    _id: string,
    title: string,
    performancegoal: IPerformanceGoal,
    performanceGoalId: IPerformanceGoal
    createdBy: string,
    description: string,
    assignedCount: number,
    percentage: number,
    participants: IParticipants[],
    participantsIds: string[],
    dueDate: string,
    isDeleted: boolean,
    createdAt: string,
    updatedAt: string,
    assignee: IAssignee,
    assigneeId?: IAssignee,
    assigneeDetails?: IAssignee[],
    type?: string,
    qaStatus?: string,
    priority?: string
}