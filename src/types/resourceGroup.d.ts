
import { Pagination, IApiPayload } from 'src/types/api'

export interface IResourceGroup {
    name: string
    description: string
    logo: string
    members: string[]
    privacy: string
}


export interface IResourceGroupAPI extends IResourceGroup {
    _id: string,
    createdAt: Date
    updatedAt: Date
}

export interface IResourceGroupForm extends Omit<IResourceGroup, ['_id', 'createdAt', 'updatedAt']> { }

export type IResourceGroupKeys = keyof IResourceGroupForm;

export interface IPayload {
    pagination: Pagination;
    entities: IResourceGroupAPI[];
}

interface IGetAll extends IApiPayload<IPayload> { }