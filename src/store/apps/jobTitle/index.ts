// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import { toast } from 'react-toastify';

import JobTitleServices from 'src/Services/JobTitle.service';
import { IJobTitle } from 'src/types/jobTitle';

interface InitialState {
    Jobtitles: IJobTitle[],
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}


// ** Fetch Channel
export const getAllJobTitleAction = createAsyncThunk('jobTitle/fetchAll', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await JobTitleServices.getAllJobTitle();
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
}
)
export const addNewJobTitleAction = createAsyncThunk('jobTitle/add', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await JobTitleServices.addNewJobTitle(data);
        if (response) {
            dispatch(getAllJobTitleAction({}))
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
    name: 'jobTitle',
    initialState: {
        Jobtitles: []
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },

    },
    extraReducers: builder => {
        builder.addCase(getAllJobTitleAction.fulfilled, (state, action) => {
            const { data: { entities } } = action.payload
            state.Jobtitles = entities || []
        })
    }

})

export default slice.reducer