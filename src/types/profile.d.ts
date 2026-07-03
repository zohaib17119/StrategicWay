
import { Pagination, IApiPayload } from 'src/types/api'
import { ILocation } from './global'

export interface IProfile {
    business: string
    firstName: string
    lastName: string
    dateOfBirth: string
    phoneNumber: string
    email: string
    location?: ILocation
    position?: string
    website?: string
    gender?: "MALE" | "FEMALE" | string
    facebook?: string
    twitter?: string
    instagram?: string
    linkedin?: string
    profilePicUrl?: string
    role?: string
    password?: string
    confirmPassword?: string,
    businessId?: string,
    business: any,
    roleId?: string,
    isinvitationHashExpired?: boolean
}

export interface IProfileAPI extends IProfile {
    _id: string,
    createdAt: Date
    updatedAt: Date
}


export interface IPayload {
    pagination: Pagination;
    entities: IProfileAPI[];
}


export interface IPatchHashUserPasswordForm {
    password: string
}


export interface IUpdateProfilePic {
    profilePicUrl?: string
}

export interface IUpdateBulkUsers {
    usersIds: string[];
    bodyData: {
        departmentId?: string;
        ethnicity?: string;
        jobLevel?: string;
        position?: string;
        roleId?: string;
        licenses?: string[];
    };
}