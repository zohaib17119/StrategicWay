import { IBusinessAPI } from "./business";
import { ILocation } from "./global";

export type ErrCallbackType = (err: { [key: string]: string }) => void;

export class Permission implements IPermission {
    BrandStrategy: boolean = false
    cultureCheck: boolean = false
    cultureCheckEmployerFacing: boolean = false
    cultureCheckCustomerFacing: boolean = false
    personalCultureCheck: boolean = false
    presentation: boolean = false
    consultant: boolean = false
    brandStrategyPossessCardEmployee: boolean = false
    peopleAndOrganizationPossessCardEmployee: boolean = false
    salesAndMarketingPossessCardEmployee: boolean = false
    operationsPossessCardEmployee: boolean = false
    technologyAndDigitalPossessCardEmployee: boolean = false
    customerExperiencePossessCardEmployee: boolean = false
    brandStrategyPossessCardCustomer: boolean = false
    peopleAndOrganizationPossessCardCustomer: boolean = false
    salesAndMarketingPossessCardCustomer: boolean = false
    operationsPossessCardCustomer: boolean = false
    TechnologyAndDigitalPossessCardCustomer: boolean = false
    customerExperiencePossessCardCustomer: boolean = false
    brandStrategyPossessCardUser: boolean = false
    peopleAndOrganizationPossessCardUser: boolean = false
    salesAndMarketingPossessCardUser: boolean = false
    operationsPossessCardUser: boolean = false
    technologyAndDigitalPossessCardUser: boolean = false
    customerExperiencePossessCardUser: boolean = false
    peopleAndOrganization: boolean = false
    assessment: boolean = false
    surveys: boolean = false
    polls: boolean = false
    Development: boolean = false
    learning: boolean = false
    certifications: boolean = false
    community: boolean = false
    socialFeed: boolean = false
    SocialProfile: boolean = false
    resourceGroup: boolean = false
    mentorship: boolean = false
    rewards: boolean = false
    talent: boolean = false
    recruitment: boolean = false
    SalesAndMarketing: boolean = false
    crm: boolean = false
    engagement: boolean = false
    callCenter: boolean = false
    campaign: boolean = false
    operations: boolean = false
    financial: boolean = false
    bookKeeping: boolean = false
    financialOverview: boolean = false
    accountPayable: boolean = false
    accountRecievables: boolean = false
    bankReconciliation: boolean = false
    performanceGoals: boolean = false
    projects: boolean = false
    tasks: boolean = false
    sequences: boolean = false
    customerExperience: boolean = false
    service: boolean = false
    feedback: boolean = false
    success: boolean = false
    TechnologyAndDigital: boolean = false
    digitalBuilder: boolean = false
    integrations: boolean = false
    settings: boolean = false
    account: boolean = false
    business: boolean = false
    editProfile: boolean = false
    passwordReset: boolean = false
    twoFactorAuthentication: boolean = false
    accountSync: boolean = false
    manageBusiness: boolean = false
    manageEmployees: boolean = false
    rolesAndPermissions: boolean = false
    JobsAndDepartments: boolean = false
    integrateExternalData: boolean = false
    eventTypesAndLayouts: boolean = false
    addUser: boolean = false
    importUsers: boolean = false
    exportUsers: boolean = false
    deleteUsers: boolean = false
    resetUsersPassword: boolean = false
    editUserDetails: boolean = false
    createNewRoles: boolean = false
    manageUsersPermissions: boolean = false
    addJobs: boolean = false
    editdeleteJobs: boolean = false
    addDepartments: boolean = false
    editdeleteDepartment: boolean = false
    dashboardFeatures: boolean = false
    employeeDashboard: boolean = false
    customerDashboard: boolean = false
    rcmDashboard: boolean = false
    employerNetPromoterScore: boolean = false
    employeeCultureScorecard: boolean = false
    sportsIQDashboard: boolean = false
    robiAnalyzeData: boolean = false
    Promoters: boolean = false
    passives: boolean = false
    detractors: boolean = false
    NPSENPS: boolean = false
    exportData: boolean = false
    NetPromoterScore: boolean = false
    customerCultureScorecard: boolean = false
    pacsLogs: boolean = false
    vendorLogs: boolean = false
    teamIQ: boolean = false
    sportsScorecard: boolean = false
    conversationsLog: boolean = false
    statistics: boolean = false
    pageViews: boolean = false
    generalPermissions: boolean = false
    createNewButtonInSideNavbar: boolean = false
    uploadFileButtonInSideNavbar: boolean = false
    robiAi: boolean = false
    inbox: boolean = false
    directMessage: boolean = false
    spacesMessages: boolean = false
    robiCustomerSupport: boolean = false
    sportsPermissions: boolean = false
    matchups: boolean = false
    revenueCycleManagementPermissions: boolean = false
    billingAndReconciliation: boolean = false
    accountPayables: boolean = false
    dataMatching: boolean = false
    summaryReport: boolean = false
    APDashboard: boolean = false
    adminPermissions: boolean = false
    socialStrategyEngine: boolean = false
    BCSAdmin: boolean = false
    SurveysAdmin: boolean = false
    pollsAdmin: boolean = false
    learningAdmin: boolean = false
    resourceGroupAdmin: boolean = false
    mentorshipAdmin: boolean = false
    rewardsAdmin: boolean = false
    recruitmentAdmin: boolean = false
    CRMAdmin: boolean = false
    callCenterAdmin: boolean = false
    campaignAdmin: boolean = false
    socialStrategyEngineAdmin: boolean = false
    performanceGoalsAdmin: boolean = false
    projectsAdmin: boolean = false
    tasksAdmin: boolean = false
    sequencesAdmin: boolean = false
    events: boolean = false
    scheduleMeeting: boolean = false
    instantMeeting: boolean = false
    AiScheduleMeeting: boolean = false
    adminDashboardPermission: boolean = false
    recommendations: boolean = false
    peoples: boolean = false
    recents: boolean = false
    files: boolean = false
    comments: boolean = false
    brandAssests: boolean = false
    addPoints: boolean = false
    myRobi: boolean = false
    certificationsAdmin:boolean =false
}
export interface IPermission {
    BrandStrategy: boolean,
    cultureCheck: boolean,
    cultureCheckEmployerFacing: boolean,
    cultureCheckCustomerFacing: boolean,
    personalCultureCheck: boolean,
    presentation: boolean,
    consultant: boolean,
    brandStrategyPossessCardEmployee: boolean,
    peopleAndOrganizationPossessCardEmployee: boolean,
    salesAndMarketingPossessCardEmployee: boolean,
    operationsPossessCardEmployee: boolean,
    technologyAndDigitalPossessCardEmployee: boolean,
    customerExperiencePossessCardEmployee: boolean,
    brandStrategyPossessCardCustomer: boolean,
    peopleAndOrganizationPossessCardCustomer: boolean,
    salesAndMarketingPossessCardCustomer: boolean,
    operationsPossessCardCustomer: boolean,
    TechnologyAndDigitalPossessCardCustomer: boolean,
    customerExperiencePossessCardCustomer: boolean,
    brandStrategyPossessCardUser: boolean,
    peopleAndOrganizationPossessCardUser: boolean,
    salesAndMarketingPossessCardUser: boolean,
    operationsPossessCardUser: boolean,
    technologyAndDigitalPossessCardUser: boolean,
    customerExperiencePossessCardUser: boolean,
    peopleAndOrganization: boolean,
    assessment: boolean,
    surveys: boolean,
    polls: boolean,
    Development: boolean,
    learning: boolean,
    certifications: boolean,
    community: boolean,
    socialFeed: boolean,
    SocialProfile: boolean,
    resourceGroup: boolean,
    mentorship: boolean,
    rewards: boolean,
    talent: boolean,
    recruitment: boolean,
    SalesAndMarketing: boolean,
    crm: boolean,
    engagement: boolean,
    callCenter: boolean,
    campaign: boolean,
    operations: boolean,
    financial: boolean,
    bookKeeping: boolean,
    financialOverview: boolean,
    accountPayable: boolean,
    accountRecievables: boolean,
    bankReconciliation: boolean,
    performanceGoals: boolean,
    projects: boolean,
    tasks: boolean,
    sequences: boolean,
    customerExperience: boolean,
    service: boolean,
    feedback: boolean,
    success: boolean,
    TechnologyAndDigital: boolean,
    digitalBuilder: boolean,
    integrations: boolean,
    settings: boolean,
    account: boolean,
    business: boolean,
    editProfile: boolean,
    passwordReset: boolean,
    twoFactorAuthentication: boolean,
    accountSync: boolean,
    manageBusiness: boolean,
    manageEmployees: boolean,
    rolesAndPermissions: boolean,
    JobsAndDepartments: boolean,
    integrateExternalData: boolean,
    eventTypesAndLayouts: boolean,
    addUser: boolean,
    importUsers: boolean,
    exportUsers: boolean,
    deleteUsers: boolean,
    resetUsersPassword: boolean,
    editUserDetails: boolean,
    createNewRoles: boolean,
    manageUsersPermissions: boolean,
    addJobs: boolean,
    editdeleteJobs: boolean,
    addDepartments: boolean,
    editdeleteDepartment: boolean,
    dashboardFeatures: boolean,
    employeeDashboard: boolean,
    customerDashboard: boolean,
    rcmDashboard: boolean,
    employerNetPromoterScore: boolean,
    employeeCultureScorecard: boolean,
    sportsIQDashboard: boolean,
    robiAnalyzeData: boolean,
    Promoters: boolean,
    passives: boolean,
    detractors: boolean,
    NPSENPS: boolean,
    exportData: boolean,
    NetPromoterScore: boolean,
    customerCultureScorecard: boolean,
    pacsLogs: boolean,
    vendorLogs: boolean,
    teamIQ: boolean,
    sportsScorecard: boolean,
    conversationsLog: boolean,
    statistics: boolean,
    pageViews: boolean,
    generalPermissions: boolean,
    createNewButtonInSideNavbar: boolean,
    uploadFileButtonInSideNavbar: boolean,
    robiAi: boolean,
    inbox: boolean,
    directMessage: boolean,
    spacesMessages: boolean,
    robiCustomerSupport: boolean,
    sportsPermissions: boolean,
    matchups: boolean,
    revenueCycleManagementPermissions: boolean,
    billingAndReconciliation: boolean,
    accountPayables: boolean,
    dataMatching: boolean,
    summaryReport: boolean,
    APDashboard: boolean,
    adminPermissions: boolean,
    socialStrategyEngine: boolean,
    BCSAdmin: boolean,
    SurveysAdmin: boolean,
    pollsAdmin: boolean,
    learningAdmin: boolean,
    resourceGroupAdmin: boolean,
    mentorshipAdmin: boolean,
    rewardsAdmin: boolean,
    recruitmentAdmin: boolean,
    CRMAdmin: boolean,
    callCenterAdmin: boolean,
    campaignAdmin: boolean,
    socialStrategyEngineAdmin: boolean,
    performanceGoalsAdmin: boolean,
    projectsAdmin: boolean,
    tasksAdmin: boolean,
    sequencesAdmin: boolean,
    events: boolean,
    scheduleMeeting: boolean,
    instantMeeting: boolean,
    AiScheduleMeeting: boolean,
    adminDashboardPermission: boolean,
    recommendations: boolean,
    peoples: boolean,
    recents: boolean,
    files: boolean,
    comments: boolean,
    brandAssests: boolean
    addPoints: boolean
    myRobi: boolean
     certificationsAdmin:boolean

}
export interface IAuth {
    [key: string]: any;
}

export type LoginParams = {
    email: string;
    password: string;
};

export type RegisterParams = {
    email: string;
    username: string;
    password: string;
};

export type UserDataType = {
    id: number;
    role: { id: string; code: string };
    email: string;
    fullName: string;
    username: string;
    password: string;
    avatar?: string | null;
};

export type AuthValuesType = {
    loading: boolean;
    setLoading: (value: boolean) => void;
    logout: () => void;
    isInitialized: boolean;
    user: UserDataType | null;
    setUser: (value: UserDataType | null) => void;
    setIsInitialized: (value: boolean) => void;
    login: (params: LoginParams, errorCallback?: ErrCallbackType) => void;
    register: (params: RegisterParams, errorCallback?: ErrCallbackType) => void;
};

export type metadataValuesType = {
    exif: {
        DateTimeOriginal: string;
    };
    gps: {
        lat: number | null;
        lng: number | null;
    };
    height: number;
    isFull: boolean;
    orientation: number;
    width: number;
};

export type fileValuesType = {
    attributes: {
        extension: "jpg" | string;
        metadata: metadataValuesType;
        mimeType: string;
        name: string;
        size: number;
    };
    fileId: string;
    fileUrl: string;
    type: "image" | string;
    updatedAt: string;
};

export type userValuesType = {
    avatarCustomUrl: string;
    avatarFileId: string;
    createdAt: string;
    displayName: string;
    flagCount: number;
    hashFlag: null | any;
    isDeleted: boolean;
    isGlobalBan: boolean;
    metadata: metadataValuesType;
    path: string;
    permission: string[];
    roles: string[];
    updatedAt: string;
    userId: string;
    _id: number;
};


interface IRole {
    name: string;
    features: string[];
    code: string;
    _id: string
    features: string[];
}


interface IDepartment {
    title: string;
    _id: string
}

export interface IUser {
    _id: string,
    business: IBusinessAPI,
    businessId: string,
    blocked_transactions: boolean,
    description?: string,
    businessQuestionsAnswered: boolean,
    createdBy: string,
    date_of_birth?: string,
    bio?: string;
    dateOfBirth: string,
    first_name?: string,
    last_name?: string,
    firstName: string,
    lastName: string,
    email: string,
    gender: string,
    website: string,
    permissions: string[],
    phone?: string,
    phoneNumber: string,
    role: string,
    status: boolean,
    type: string,
    position: string,
    verified: boolean,
    profilePicUrl?: string,
    coverPicUrl?: string,
    lifeExperience?: Array,
    skills?: Array,
    profileviews: number,
    cultureGroup?: Array,
    socialLinks?: {
        facebook?: string;
        instagram?: string;
        linkedin?: string;
        twitter?: string;
    };
    location: ILocation
    roleId: IRole
    reward: {
        points: number
        pointsToReedem: number
        pointsToSend: number
        amount: number
    }
    password?: string
    confirmPassword?: string
    isinvitationHashExpired?: boolean
    invitationHash?: string
    departmentId?: IDepartment
    mentorship?: {
        isOpenToMentorship: boolean,
        isLookingForMentorship: boolean
    },
    role_code: string
    ethnicity?: string
    // race?: string
    personOfColor?: string
    tenure?: number
    satisfactionLevel?: number
    performanceLevel?: number
    satisfactionLevelDate?: string
    performanceLevelDate?: string
    salary?: number
    jobLevel?: string
    disability?: "yes" | "no"
    hireDate?: string
    supervisor?: string
    enpsRating?: number
    employeeId?: string
    domain?: string

    // added this to show csv data as in improper data we dont have populated department
    department?: string
    isDeleted?: boolean
    isActive?: boolean
    isMfaVerified?: boolean
    mfaVerificationType?: string
    verificationOtp?: Object
    thirdPartyAuthTokens?: {
        refresh_token: string
        access_token: string
        accountType: "GOOGLE" | "MICROSOFT"
    }
    youtubeAuthTokens?: {
        refresh_token: string
        access_token: string
        email: string
    }
    supervisorId?: IUser
}



export interface IUserAPI extends IUser {
    createdAt: Date
    updatedAt: Date
}
export interface ISubscription {
    _id: Date
    name: string
    description: string
    maxUsersCount: number
    features: any[]
    isDeleted: boolean
    createdBy: string
    updatedBy: string
    createdAt: Date
    updatedAt: Date
    price: number
}

export interface IUserSurveyPermissionAPI {
    _id: string,
    businessId: string,
    email: string,
    profilePicUrl: string,
    firstName: string,
    lastName: string,
    roleId: string,
}


export interface IScoreCardAPI {
    diverse_per: number,
    men_per: number,
    poc_per: number,
    white_per: number,
    women_per: number,
    total: number,

    jobLevel: { count: number, jobLevel: string | number | null, percentage: number },
    satisfactionLevel: { count: number, satisfactionLevel: string | number | null, percentage: number },
    tenureBracket: { count: number, tenureBracket: string | number | null, percentage: number },
    performanceLevel: { count: number, performanceLevel: string | number | null, percentage: number },

}
export interface IConfigurations {
    _id: string,
    businessId: string,
    identifier: string,
    meta: any,
}
