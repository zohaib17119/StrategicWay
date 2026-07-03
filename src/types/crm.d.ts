import { CrmLifeCycleStages } from "src/constants/crm"
import { IUserAPI } from "./auth"
import { IJobTitle } from "./jobTitle"

export interface IContact {
    name: string
    organization?: IOrganizationAPI
    jobTitle?: {
        _id: string,
        title: string,
    }
    email: string
    phoneNumber: string
    linkedinUrl?: string
    stage?: string
    source?: SourceType
    location?: {
        state: string | null
        city: string | null
        country: string | null
    }
    profilePicUrl?: string
    totalDealValue?: string
    contactType?: string
}
export interface ICrmCall {
    datetime: string
    contactId: string
    name: string
    language: string
    number: string
    callType: string
    voiceType: string
    prompt: string
    knowledgeBase: []
}
export interface IContactAPI extends IContact {
    _id: string
    createdAt: Date
    updatedAt: Date
}



export interface IOrganization {
    apolloId?: string
    name: string
    linkedinUrl?: string
    phoneNumber?: string
}
export interface IOrganizationAPI extends IOrganization {
    _id: string
    createdAt?: Date
    updatedAt?: Date
}






export interface ICrmActivityForm {
    contactId?: string;
    type: string;
    meta?: {
        from?: string
        to?: string
        subject?: string
        emailBody?: string
        note?: string
        message?: string
        attachments?: any
    }
    dealId?: string;
}




export interface ICrmActivityAPI extends ICrmActivityForm {
    _id: string
    createdAt?: Date
    updatedAt?: Date
}


export type CrmActivityTypesTypes = "EMAIL" | "CALL" | "MEETING" | "NOTES" | "SMS"


export type SourceType = "APOLLO" | "stretegic" | "FILE"







export interface ICrmListForm {
    title: string
    contacts: string[]
}

export interface ICrmListAPI extends ICrmListForm {
    _id: string
    contacts: IContactAPI[]
    createdAt?: Date
    updatedAt?: Date
}






export interface ICrmDealsForm {
    name: string;
    description: string;
    value: number;
    contactId: string;
    organization: {
        _id: string;
        name: string;
    };
    salesRep: string;
    leadSource: string;
    stage: CrmLifeCycleStages.Approach | CrmLifeCycleStages.Close | CrmLifeCycleStages.Discovery | CrmLifeCycleStages.Lost | CrmLifeCycleStages.Pending | CrmLifeCycleStages.ValueProposition;
    closeDate: string;
    winProbablity: number;
}

export interface ICrmDealsAPI extends ICrmDealsForm {
    _id: string
    createdAt?: Date
    updatedAt?: Date
    salesRep?: IUserAPI;
    contactId?: IContactAPI;
}




export interface ICrmStatsAPI {
    deal: {
        totalCount: number;
        totalRevenue: number;
        totalRevenueAvg: number;
        DealsInPipelineCount: number;
        dealsClosedWonCount: number;
        dealsClosedWonRevenue: number;
        dealsClosedWonAvg: number;
        DealsInPipelineValue: number;
        DealsInPipelineValueAvg: number;
    }
    contact: {
        nurtured: number;
        engaged: number;
        engagedPerc: number;
        nurturedPerc: number;
        total: number;
    }

}
