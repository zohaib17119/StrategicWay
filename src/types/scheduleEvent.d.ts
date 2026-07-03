export interface IScheduleEvent {
    eventPrivacy: string,
    eventName: string,
    eventInvitedPeoples: array,
    externalUserEmails?: string[],
    fromTime?: string,
    toTime?: string,
    eventDescription: string,
    prompt?: string,
    interviewType?: string,
    knowledgeBase?: string,
    workspaceId?: string,
    workspaceFolderId?: string,
}