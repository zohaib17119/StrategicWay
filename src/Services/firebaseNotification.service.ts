import axios, { AxiosResponse } from 'axios'
import { RegisterDevice, SendMessageToUsers, SendMessageToTopic, IRegisterDeviceForNotification } from 'src/types/notification'
import { Pagination } from 'src/types/api'
import FirebaseNotificationInstance from './httpsFirebaseNotification.service';
import {ServerlessCore} from './httpServerless.service';

const Services = {
    registerDevice(body: RegisterDevice): Promise<AxiosResponse> {
        return FirebaseNotificationInstance.post(`/register-device`, { deviceToken: body.deviceToken, type: body.type },);
    },
    unRegisterDevice(body: { userDeviceIdentifier: string }): Promise<AxiosResponse> {
        return FirebaseNotificationInstance.post(`/unregister-device`, body);
    },
    subscribeToTopic(body: { topicName: string }): Promise<AxiosResponse> {
        return FirebaseNotificationInstance.post(`/subscribe-to-topic`, body);
    },
    unsubscribeToTopic(body: { topicName: string }): Promise<AxiosResponse> {
        return FirebaseNotificationInstance.post(`/unsubscribe-to-topic`, body);
    },
    sendMessageToUsers(body: SendMessageToUsers): Promise<AxiosResponse> {
        return FirebaseNotificationInstance.post(`/send-message-to-users`, body);
    },
    sendMessageToTopic(body: SendMessageToTopic): Promise<AxiosResponse> {
        return FirebaseNotificationInstance.post(`/send-message-to-topic`, body);
    },
    getNotifications({ page, limit }: Pagination): Promise<AxiosResponse> {
        return FirebaseNotificationInstance.get(`/send-message-to-topic?page=${page}&limit=${limit}`);
    },
    markNotificationAsRead(body: { notificationIds: string[] }): Promise<AxiosResponse> {
        return FirebaseNotificationInstance.post(`/mark-notifications-as-read`, body);
    },
    unreadNotificationCount(): Promise<AxiosResponse> {
        return FirebaseNotificationInstance.get(`/notifications-un-read-count`,);
    },


    registerDeviceForNotification(body: IRegisterDeviceForNotification): Promise<AxiosResponse> {
        return ServerlessInstance.post(`/api/user/user-device`, body);
    },
};

export default Services;

