// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import { toast } from 'react-toastify';

import IndustryServices from 'src/Services/industry.service';
import { IIndustry } from 'src/types/industry';

interface InitialState {
    industries: IIndustry[],
    status: 'pending' | 'error' | 'success' | 'idle';
}
interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

// ** Fetch Industry
export const getAllIndustriesFetchAction = createAsyncThunk('industries/fetchAll', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await IndustryServices.getAllIndustries();
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
}
)
export const addNewIndustriesAction = createAsyncThunk('industries/add', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await IndustryServices.addNewIndustry(data);
        if (response) {
            dispatch(getAllIndustriesFetchAction({}))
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


export const fetchAllForGuestAction = createAsyncThunk(
    'industry/guest/fetchAll',
    async () => {
        const response = await IndustryServices.getAllForGuest()
        return response.data
    }
)
export const getAllIndustriesPubliclyAction = createAsyncThunk('industry/public/fetchAll', async () => {
    try {
        const response = await IndustryServices.getAllIndustriesPublicly()
        return response.data
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        return error.response.data;
    }
})

// @ts-ignore 
export const slice = createSlice({
    name: 'industry',
    initialState: {
        industries: []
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
        builder.addCase(getAllIndustriesFetchAction.fulfilled, (state, action) => {
            const { data } = action.payload
            state.industries = data || []
        })
        builder.addCase(fetchAllForGuestAction.fulfilled, (state, action) => {
            const { data } = action.payload
            state.industries = data || []
        })
        builder.addCase(getAllIndustriesPubliclyAction.fulfilled, (state, action) => {
            const { data } = action.payload
            state.industries = data || []
        })
    }

})

export default slice.reducer