export interface IDepartment {
    title: string
}
export interface IDepartmentAPI extends IDepartment {
    _id: string
    createdAt: Date
    updatedAt: Date
}

export type IDepartmentKeys = keyof IDepartmentForm;