// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import { toast } from 'react-toastify';

import ChannelServices from 'src/Services/channel.service';
import { IChannel } from 'src/types/channel';

interface InitialState {
    channels: IChannel[],
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}


// ** Fetch Channel
export const getAllChannelAction = createAsyncThunk('channel/fetchAll', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await ChannelServices.getAllChannel();
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
}
)
export const addNewChannelAction = createAsyncThunk('channel/add', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await ChannelServices.addNewChannel(data);
        if (response) {
            dispatch(getAllChannelAction({}))
            toast.success(response.data.message || "Success")
        }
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
    name: 'channel',
    initialState: {
        channels: []
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
        handleBusiness: (state, action) => {
            return { ...state, business: action.payload }
        },
        handleMergeDisconnectStatus: (state, action) => {
            return { ...state, disconnectStatus: action.payload }
        },
    },
    extraReducers: builder => {
        builder.addCase(getAllChannelAction.fulfilled, (state, action) => {
            const { data: { entities } } = action.payload
            state.channels = entities || []
        })
    }

})

export default slice.reducer