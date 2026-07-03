// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'

import Service from '../../../Services/surveyresponse.service'

// ** Types Imports
import { ISurveyReport, ISurveyResponse } from '../../../types/survey'
import { Pagination } from 'src/types/api'

interface InitialState {
    surveyresponses: ISurveyResponse[],
    surveyresponse: ISurveyResponse,
    surveyreports: ISurveyReport[],
    total: number;
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

// ** Single Fetch Action
export const fetchAction = createAsyncThunk(
    'surveyresponse/fetch',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.getById(id);
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)
// ** Single Fetch Action 
export const fetchReportAction = createAsyncThunk(
    'surveyresponse/fetchreport',
    async (id: string) => {
        const response = await Service.getAllReports(id);
        return response.data.data
    }
)

// ** Fetch Action
export const fetchAllAction = createAsyncThunk(
    'surveyresponse/fetchAll',
    async (Pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.getAll(Pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Add Action
export const addAction = createAsyncThunk(
    'surveyresponse/add',
    async (data: ISurveyResponse, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.add(data);
            toast.success(response.data.message)
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Update Action
export const updateAction = createAsyncThunk(
    'surveytemplate/update',
    async ({ id, data }: { id: string, data: { questions: ISurveyResponse['questions'], status: ISurveyResponse['status'] } }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.update(id, data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)


export const slice = createSlice({
    name: 'surveyresponse',
    initialState: {
        surveyresponses: [],
        surveyresponse: {},
        surveyreports: {},
        total: 0,
        status: "idle"
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
    },
    extraReducers: builder => {
        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const { result, count } = action.payload.data;

            state.surveyresponses = result || []
            state.total = count || 0
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            return { ...state, surveyresponse: data }
        })
        builder.addCase(fetchReportAction.fulfilled, (state, action) => {
            const { result } = action.payload;
            return { ...state, surveyreports: result }
        })

    }
})

export default slice.reducer
