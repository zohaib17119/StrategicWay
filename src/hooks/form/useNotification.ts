// ** Third Party Imports
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup/dist/yup'

// ** Store Imports
import { useDispatch, useSelector } from 'react-redux'

// ** Types import
import { RootState, AppDispatch } from '../../store'

// ** Import Custom hooks

// ** Actions Imports
import {
    markNotificationAsRead,
    registerDevice, registerDeviceForNotificationAction, unreadNotificationCount, unregisterDevice
} from '../../store/apps/notification'

import { exampleSchema } from '../../schema'
import { sendTopicNotificationAction } from 'src/store/apps/notification'
import { IRegisterDeviceForNotification, RegisterDevice, SendMessageToTopic } from 'src/types/notification'

const defaultValues = {
    name: '',
}

export const useNotification = () => {

    // ** Hook
    const dispatch = useDispatch<AppDispatch>()
    const store = useSelector((state: RootState) => state.notification)
    const form = useForm({
        defaultValues,
        mode: 'onChange',
        resolver: yupResolver(exampleSchema.add)
    })
    const sendTopicNotification = async (data: SendMessageToTopic) => {
        dispatch(sendTopicNotificationAction(data))
    }

    const registerFirebaseDevice = async (data: RegisterDevice) => {
        return dispatch(registerDevice(data))
    }

    const unregisterFirebaseDevice = async (data: { userDeviceIdentifier: string }) => {
        return dispatch(unregisterDevice(data))
    }

    const userNotificationCount = async () => {
        return dispatch(unreadNotificationCount({}))
    }

    const markNotificationsRead = async (data: { notificationIds: string[] }) => {
        return dispatch(markNotificationAsRead(data))
    }




    const registerDeviceForNotification = async (data: IRegisterDeviceForNotification) => {
        return dispatch(registerDeviceForNotificationAction(data))
    }

    return { 
        form, store, sendTopicNotification, registerFirebaseDevice, unregisterFirebaseDevice, userNotificationCount, markNotificationsRead, 
        registerDeviceForNotification ,
     }

}
