import { EventTypesEnums } from "src/schema/event"
import { IUser } from "./auth"

export interface IPollAnswer {
    _id: string,
    answer: string,
    count?: number,
}

export interface IPoll {
    answers: IPollAnswer[],
    createdAt: string,
    isDeleted: boolean,
    question: string,
    updatedAt: string,
    event: string,
    _id: string,
}


export interface IBrandAssets {
    business: string,
    colors: string[],
    logos: string[],
    fonts: string[],
    _id: string,
    createdAt?: string,
    updatedAt?: string,
}

interface IComments {
    createdAt: string,
    file: string,
    isDeleted: boolean,
    updatedAt: string,
    _id: string,
    comments: ICommentBody[],
}
interface ICommentBody {
    comment: string,
    commentBy: ICommentBy,
    like: number,
    _id: string,
    reply: IAnswerBody[],
}

interface IAnswerBody {
    answer: string,
    answerBy: string,
    _id: string,
}

interface ICommentBy {
    first_name: string,
    last_name: string,
    gender: string,
    email: string,
    _id: string,
}



///// Event Agenda Interface 
interface IAgenda {
    agenda: string,
    _id: string,
}

export interface IEventAgenda {
    _id: string,
    event: string,
    isDeleted: boolean,
    agenda: IAgenda[],
    createdAt: string,
    updatedAt: string,
}




export interface IEvent {
    _id: string,
    type: string,
    title: string,
    description: string,
    type: "EVENT",
    meta: {
        attachment?: string[],
        startDate?: string,
        endDate?: string,
        invite?: {
            userId: string,
            role: 'host' | 'listener' | 'speaker'
        }[]
        host?: {
            userId: string,
            role: 'host'
        },
        status: 'ONGOING' | 'UPCOMING' | 'ARCHIVED',
        type: 'PUBLIC' | 'PRIVATE',
        agendaId?: unknown,
        eventTypeId?: string,
    }
    eventType?: IEventTypeAPI,
    host?: IUser
    users?: IUser[]
}



export interface ISelectedInvitationUsers {
    userId: string,
    role: 'host' | 'listener' | 'speaker'
}



export interface IEventTypeForm {
    _id?: string,
    title: string,
    layoutType: string,
}

export interface IEventTypeAPI {
    _id: string,
    title: string,
    layoutType: EventTypesEnums.GROUP | EventTypesEnums.ONEONONE | EventTypesEnums.WEBINAR,
}
