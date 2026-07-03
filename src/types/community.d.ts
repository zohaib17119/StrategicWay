import { Pagination, IApiPayload } from 'src/types/api'

interface IMeta{
    attachment:string
    meetingUrl:string
    invite:string[]
}
export interface ICommunity {
    type: 'POST' |'REWARD' | 'EVENT' | 'VIDEO' | 'PHOTO'
    title: string
    description?: string
    meta?: IMeta
}


export interface ICommunityAPI extends ICommunity {
    _id: string,
    createdAt: Date
    updatedAt: Date
}

export interface ICommunityForm extends Omit<ICommunity, ['_id', 'createdAt', 'updatedAt']> { }

export type ICommunityKeys = keyof ICommunityForm;

export interface IPayload {
    pagination: Pagination;
    entities: ICommunityAPI[];
}

export interface ICommunityProfile {
    _id: string 
    profilePicUrl: string 
    coverPicUrl: string 
    totalFollowers: string 
    totalFollowing: string  
    reward?: Reward
    isMentor: boolean 
    mentor?: Mentor 
    recognition?: any 
    skills: string[]
    groups: string[]
    firstName: string 
    lastName: string 
    email:string 
    isFollowed: boolean
}
export interface Reward {
    points?: string 
    pointsToSend?: string 
    amount?: string
    pointsToRedeem?: string 
}
export interface Mentor {
    _id: string
    description: string     
}
interface IGetAll extends IApiPayload<IPayload> { }