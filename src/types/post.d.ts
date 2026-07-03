
import { Pagination, IApiPayload } from 'src/types/api'
import { IProfileAPI } from './profile'

interface IMeta {
    attachment: string[]
    meetingUrl: string
    invite: string[]
}
export interface IPost {
    type: 'POST' | 'REWARD' | 'EVENT' | 'VIDEO' | 'PHOTO' | 'SHARED'
    title: string
    description?: string
    meta?: IMeta
    postId?: string
    resourceGroupId?: string
    rewardId?: string
}


export interface IPostAPI extends IPost {
    _id: string,
    createdAt: Date
    updatedAt: Date
    userId: IProfileAPI
}

export interface IPostForm extends Omit<IPost, ['_id', 'createdAt', 'updatedAt']> { }

export type IPostKeys = keyof IPostForm;

export interface IPayload {
    pagination: Pagination;
    entities: IPostAPI[];
}

interface IGetAll extends IApiPayload<IPayload> { }