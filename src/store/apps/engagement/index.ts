// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

// ** Types Imports
import EngagementService from 'src/Services/engagement.service';

interface InitialState {
    organizationTask: [],
    total: number,
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

export const getAllOrganizationnTaskAction = createAsyncThunk('engagement/fetchAllOrganizationTask', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await EngagementService.GetOrganizationTask(data);
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

// @ts-ignore 
export const slice = createSlice({
    name: 'engagement',
    initialState: {
        status: "idle",
        organizationTask: [],
        total: 0
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
    },

    extraReducers: builder => {
        builder.addCase(getAllOrganizationnTaskAction.fulfilled, (state, action) => {
            const { tasks, taskCount } = action?.payload?.data;
            state.organizationTask = tasks || [];
            state.total = taskCount || 0

        });


    }

})

export default slice.reducer