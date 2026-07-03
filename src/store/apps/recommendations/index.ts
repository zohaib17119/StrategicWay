

// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'

import Service from '../../../Services/recommendations.service'

// ** Types Imports
import { ISurvey } from '../../../types/survey'
import { Pagination } from 'src/types/api'

interface InitialState {
    recommendations: ISurvey[] | [];
    recommendation: ISurvey | {};
    presentationRecommendations: ISurvey[] | []
    total: number;
    params: {};
    status: 'pending' | 'error' | 'success' | 'idle';
}


interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

// ** Fetch Client
export const fetchAction = createAsyncThunk(
    'recommendations/fetch',
    async (id: string) => {
        const response = await Service.getById(id);
        return response.data
    }
)

// ** Fetch Clients
export const fetchAllAdminAction = createAsyncThunk(
    'recommendations/fetchAllUser',
    async (pagination : Pagination, { getState, dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.getAdminAll(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Fetch Clients
export const fetchAllUserAction = createAsyncThunk(
    'recommendations/fetchAllAdmin',
    async (pagination : Pagination, { getState, dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.getUserAll(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Add Client
export const addAction = createAsyncThunk(
    'recommendations/add',
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.add(data);
            toast.success(response.data.message)
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** Add Client
export const updateAction = createAsyncThunk(
    'recommendations/update',
    async ({ id, data }: { id: string, data: ISurvey }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.update(id, data);
            toast.success("Recommendations updated succesfully!")
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// ** Delete Client
export const deleteAction = createAsyncThunk(
    'recommendations/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.delete(id);
            toast.success("Assignment deleted succesfully!")
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// @ts-ignore
export const slice = createSlice({
    name: 'recommendations',
    initialState: {
        recommendations: [],
        recommendation: {},
        presentationRecommendations: [],
        total: 0,
        params: {},
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
        addPresentationRecommendations: (state, action) => {
            console.log('state....', state, action)
            const list = action?.payload || []
            state.presentationRecommendations = list.filter((r: any) => r?.isDeleted !== true)
        },
        updatePresentationRecommendations: (state, action) => {
            const incoming = (action?.payload || []).filter((r: any) => r?.isDeleted !== true)
            state.presentationRecommendations = [...incoming, ...state.presentationRecommendations].filter((r: any) => r?.isDeleted !== true)
        }
    },
    extraReducers: builder => {
        builder.addCase(fetchAllAdminAction.fulfilled, (state, action) => {
            const { records, totalRecordsCount } = action.payload.data;
            state.recommendations = records || []
            state.total = totalRecordsCount || 0
        })
        builder.addCase(fetchAllUserAction.fulfilled, (state, action) => {
            const { records, totalRecordsCount } = action.payload.data;
            state.recommendations = records || []
            state.total = totalRecordsCount || 0
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const data = action.payload;
            return { ...state, survey: data.data }
        })

    }
})

export const { addPresentationRecommendations, updatePresentationRecommendations } = slice.actions
export default slice.reducer
