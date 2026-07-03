import { ITask } from "./task"

interface IDepartment {
    title: string
    updatedAt: string
    createdAt: string
    _id: string
}

interface IDepartmentForm {
    title: string
}

interface IGoalStatus {
    stats: [{ percentage: number, status: string, count: number, totalCount: number  }]
    graphStats: [{ title: string, percentage: number, goalId: string , taskCount : number , createdAt : Date , tasks? : ITask[], type? : string, status? : string}]
}
interface IGoalWithTask {
    business: string
    createdBy: string
    departments: IDepartment[]
    description: string
    dueDate: string
    percentage: number
    taskCount: number
    isDeleted: boolean
    keyResults: string[]
    tasks: ITask[]
    goalPercentage: number
    tasksPercentage: any
    title: string
    type: string
    workGoal: string
    type: string
    businessGoalId:string
}
interface IIGoalWithTaskApi extends IGoalWithTask {
    updatedAt: string
    createdAt: string
    _id: string
}