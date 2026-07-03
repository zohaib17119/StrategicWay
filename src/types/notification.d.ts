import { IuserAssociation } from "./userAssociation";

export interface RegisterDevice {
    deviceToken: string;
    type: "Andriod" | "IOS" | "Web";
    authToken: string
}

export enum DeviceType {
    android = "Andriod",
    ios = "IOS",
    web = "Web"
}

export interface SendMessageToUsers {
    userIds: string[];
    type: string;
    title: string;
    icon: string;
    body: string;
    sound?: string;
    isSilent: boolean;
    isInApp: boolean;
    isPush: boolean;
    click_action: string;
    [key: string]: unknown; // Allow any other properties
}

export interface SendMessageToTopic {
    topicName: string;
    type: string;
    title: string;
    icon: string;
    body: string;
    sound: string;
    isSilent: boolean;
    click_action: string;
    [key: string]: unknown; // Allow any other properties
}

export interface INotification {
    id: string;
    notificationType: string;
    recipientUserIds: string[];
    title: string;
    notificationMessage?: string;
    body: string;
    isSilent: boolean;
    icon: string;
    clickActionURL: string;
    sound: string;
    isRead: boolean
    createdBy: string;
    isDeleted: boolean;
    businessId: string;
    sentTo: "Topic" | "UserDevices";
    createdAt: string;
    pushNotificationData: {
        [key: string]: any
    };

}
export interface NotificationContextValues {
    unreadCount: number,
    setUnreadCount: (param: number) => void,
    notifications: INotification[],
    attachFirebaseRealTimeListenerForNotifications: (param: string) => void,
    hasMoreInboxItems: boolean,
    markNotificationsAsRead: (param: { notificationIds: string[] }) => void,
    getUnreadNotificationAndUpdateStatus: (fetchedNotifications: INotification[]) => void,
    userDetails: IuserAssociation,
    userDetailsLoading:boolean
}



export interface IRegisterDeviceForNotification {
    userId: string;
    businessId: string;
    deviceId: string;
    push: {
        provider: string;
        token: string;
        tokenUpdatedAt: string;
    };
    device: {
        platform: "ANDRIOD" | "IOS" | "WEB";
        browser: string;
        browserVersion: string;
        os: string;
        appVersion: string;
        locale: string;
    };
    status: string;
    lastSeenAt: string;
}