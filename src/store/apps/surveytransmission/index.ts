// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'

import Service from '../../../Services/surveytransmission.service'

// ** Types Imports
import { ISurveyTransmission } from '../../../types/survey'
import { MonthFilter } from 'src/types/api'
import { getCurrentMonthYearForInput } from 'src/utils/date'
import { isSuccessResponse } from 'src/constants/apiResponses'

interface InitialState {
    surveytransmissions: ISurveyTransmission[],
    surveyreports: ISurveyTransmission[],
    surveygraphstats: ISurveyTransmission[],
    surveytransmission: ISurveyTransmission,
    total: number;
    status: 'pending' | 'error' | 'success' | 'idle';
    surveyGraphStats: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

// ** Single Fetch Action
export const fetchAction = createAsyncThunk(
    'surveytransmission/fetch',
    async (id: string) => {
        const response = await Service.getById(id);
        return response.data
    }
)

// ** Fetch Action
export const fetchAllAction = createAsyncThunk(
    'surveytransmission/fetchAll',
    async (data: any, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.getAll();
            dispatch(slice.actions.handleStatus('success'))
            return response.data

        } catch (error) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Add Action
export const addAction = createAsyncThunk(
    'surveytransmission/add',
    async (data: ISurveyTransmission, { getState, dispatch }: Redux) => {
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

// ** Delete Action
export const deleteAction = createAsyncThunk(
    'surveytransmission/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.delete(id);
            toast.success(response.data.message)
            dispatch(slice.actions.handleStatus('success'))

            if (isSuccessResponse(response.data)) {
                dispatch(GetSurveyStats({ month: getCurrentMonthYearForInput() }))
            }

            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)
export const archiveAction = createAsyncThunk(
    'surveytransmission/archive',
    async (body: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.archive(body?.id, body?.status);
            toast.success(response.data.message)
            dispatch(slice.actions.handleStatus('success'))

            if (isSuccessResponse(response.data)) {
                dispatch(GetSurveyStats({ month: getCurrentMonthYearForInput() }))
                dispatch(fetchAllAction({}))
            }

            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)


export const GetSurveyStats = createAsyncThunk(
    'goalstats',
    async (date: MonthFilter, { dispatch }: Redux) => {
        dispatch(slice.actions.handleSurveyGraphStatus('pending'))
        try {
            const response = await Service.getSurveyStats(date);
            dispatch(slice.actions.handleSurveyGraphStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleSurveyGraphStatus('error'))
            toast.error(error.response.data.message || "Something went wrong!")
        }
    }
)

export const slice = createSlice({
    name: 'surveytransmission',
    initialState: {
        surveytransmissions: [],
        surveyreports: [],
        surveygraphstats: [],
        surveytransmission: {},
        total: 0,
        status: "idle",
        surveyGraphStats: "idle"
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
        handleSurveyGraphStatus: (state, action) => {
            return { ...state, surveyGraphStats: action.payload }
        },
    },
    extraReducers: builder => {
        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const { result } = action.payload.data;

            state.surveytransmissions = result || []
            state.surveyreports = result || []
            state.surveygraphstats = result || []
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const data = action.payload;
            return { ...state, surveytemplate: data.data }
        })
        builder.addCase(GetSurveyStats.fulfilled, (state, action) => {
            const { result } = action.payload.data;

            state.surveyreports = result || []
            state.surveygraphstats = result || []
        })

    }
})

export default slice.reducer
