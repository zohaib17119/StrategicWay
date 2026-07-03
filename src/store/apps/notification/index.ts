

// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import Service from '../../../Services/firebaseNotification.service'

// ** Types Imports
import { INotification, IRegisterDeviceForNotification, RegisterDevice, SendMessageToTopic, SendMessageToUsers } from '../../../types/notification'
import { toast } from 'react-toastify';

interface InitialState {
    notifications: INotification[] | [];
    total: number;
    unReadCount: number;
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface DataParams {
    q: string
    role: string
    status: string
    currentPlan: string
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}


export const sendTopicNotificationAction = createAsyncThunk(
    'send_topic_notification/add',
    async (data: SendMessageToTopic, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.sendMessageToTopic(data);
            toast.success("Success")
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const sendUserNotificationAction = createAsyncThunk(
    'send_user_notification/add',
    async (data: SendMessageToUsers, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.sendMessageToUsers(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const registerDevice = createAsyncThunk(
    'register_device/add',
    async (data: RegisterDevice, { dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.registerDevice(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const unregisterDevice = createAsyncThunk(
    'unregister_device/add',
    async (data: { userDeviceIdentifier: string }, { dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.unRegisterDevice(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const unreadNotificationCount = createAsyncThunk(
    'unread_count/fetch',
    async (data: any, { dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.unreadNotificationCount();
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const markNotificationAsRead = createAsyncThunk(
    'mark_as_read/fetch',
    async (data: { notificationIds: string[] }, { dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.markNotificationAsRead(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)




export const registerDeviceForNotificationAction = createAsyncThunk(
    'device/register/serverless',
    async (data: IRegisterDeviceForNotification, { dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.registerDeviceForNotification(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// @ts-ignore
export const slice = createSlice({
    name: 'notification',
    initialState: {
        notifications: [],
        unReadCount: 0,
        total: 0,
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
        handleNotifications: (state, action) => {
            state.notifications = action.payload;
        },
    },
    extraReducers: builder => {
        builder.addCase(unreadNotificationCount.fulfilled, (state, action) => {
            const { result } = action.payload;
            state.unReadCount = result.UnReadNotificationCount
        })
    }
})

export default slice.reducer

export const { handleNotifications } = slice.actions
