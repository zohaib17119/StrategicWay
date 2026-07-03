import { IUserAPI } from "./auth";

export interface IMentorshipPreferences {
    isOpenToMentorship: boolean
    isLookingForMentorship: boolean
}



export interface IApplyForMentorship {
    mentor: string;
    mentee: string;
    createdBy: string;
    status?: 'pending' | 'accepted' | 'rejected';
}

export interface IMentorshipAPi {
    _id: string
    mentor: IUserAPI
    mentee: IUserAPI
    createdBy: IUserAPI
    type: string
    status: string
    createdAt: string
}


export interface IMentorshipRecommendationsAPi {
    _id: string,
    firstName: string,
    lastName: string,
    mentorship?: {
        isOpenToMentorship: boolean,
        isLookingForMentorship: boolean
    }
    email: string,
    profilePicUrl: string,
    position: string
    mentorshipType: "mentor" | "mentee"
}


export interface IUpdateMentorshipReqStatus {
    status?: 'pending' | 'accepted' | 'rejected';
}
