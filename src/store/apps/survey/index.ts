/* eslint-disable @typescript-eslint/no-explicit-any */


// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'

import Service from '../../../Services/survey.service'

// ** Types Imports
import { ISurvey, ISurveyReport } from '../../../types/survey'

interface InitialState {
    surveys: ISurvey[] | [];
    survey: ISurvey | object;
    user_surveys: ISurvey[] | [];
    user_survey: ISurvey | object;
    survey_report: ISurveyReport;
    total: number;
    params: object;
    status: 'pending' | 'error' | 'success' | 'idle';
}


interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

// ** Fetch Client
export const fetchAction = createAsyncThunk(
    'survey/fetch',
    async (id: string) => {
        const response = await Service.getById(id);
        return response.data
    }
)

// ** Fetch Clients
export const fetchAllAction = createAsyncThunk(
    'survey/fetchAll',
    async () => {
        const response = await Service.getAll();
        return response.data
    }
)

// ** Add Client
export const addAction = createAsyncThunk(
    'survey/add',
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
    'survey/update',
    async ({ id, data }: { id: string, data: ISurvey }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.update(id, data);
            toast.success("Survey updated succesfully!")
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
    'survey/delete',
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




// ** FETCH SURVEY for USERS MODULE

// FETCH SINGLE SURVEY 
export const fetchActionUserSurvey = createAsyncThunk(
    'user_survey/fetch',
    async (id: string) => {
        const response = await Service.getByIdUserSurvey(id);
        return response.data
    }
)

// FETCH ALL SURVEYS
export const fetchAllActionUserSurvey = createAsyncThunk(
    'user_survey/fetchAll',
    async () => {
        const response = await Service.getAllUserSurvey();
        return response.data
    }
)

// UPDATE ONE SURVEYS
export const updateActionUserSurvey = createAsyncThunk(
    'user_survey/update',
    async ({ id, data }: { id: string, data: ISurvey }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.updateUserSurvey(id, data);
            toast.success("Survey updated succesfully!")
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)




// GET SURVEY REPORT BY SURVEY ID 
export const fetchSurveyReportAction = createAsyncThunk(
    'survey_report/fetch',
    async (id: string) => {
        try {
            const response = await Service.getSurveyReportById(id);
            return response.data
        } catch (error) {
            toast.error(error.response.data.message || "Something went wrong!")
            return error.response.data;
        }
    }
)


export const slice = createSlice({
    name: 'survey',
    initialState: {
        surveys: [],
        survey: {},
        user_surveys: [],
        user_survey: {},
        survey_report: {},
        total: 0,
        params: {},
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
    },
    extraReducers: builder => {
        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const data = action.payload.data;
            state.surveys = data || []
            state.total = data.length || 0
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const data = action.payload;
            return { ...state, survey: data.data }
        })

        // USER MODULE SURVEY REDUCERS 
        builder.addCase(fetchAllActionUserSurvey.fulfilled, (state, action) => {
            const data = action.payload.data;
            state.user_surveys = data || []
        })
        builder.addCase(fetchActionUserSurvey.fulfilled, (state, action) => {
            const data = action.payload.data;
            state.user_survey = data || []
        })

        // GET SURVEY REPORT BY SURVEY ID 
        builder.addCase(fetchSurveyReportAction.fulfilled, (state, action) => {
            const data = action.payload;
            return { ...state, survey_report: data.data }
        })

    }
})

export default slice.reducer
