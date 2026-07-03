
export interface IRobiChatBox {
    user_id: string,
    business_id: string,
    query: string,
    user_role: string
    output?: string
    type?: 'heygen'
}
export interface RobiRecommendationsIBusiness {
    info: any;
    name: string;
    notes: string;
    size: string;
}

export interface RobiRecommendationsPayload {
    // userId: string;
    // businessId: string;
    companyData: string;
    userRole: string;
    recommendationType: string;
    isDeleted?: boolean;
    createdAt?: string;
    updatedAt?: string;
}
export interface ICloneVoices {
    type: string
}
export interface IAddCloneVoice {
    name: string
    file: string
}

export interface IGetPhoneNumberAction{
    areaCode: string
    name: string
}


export interface IRobiHeygenStreamChatBox {
    query: string,
    systemPrompt?: string,
    collection_list?: string[]
}

