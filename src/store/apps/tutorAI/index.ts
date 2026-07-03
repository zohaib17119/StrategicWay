

// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import Service from '../../../Services/tutorAI.service'

// ** Types Imports
import { ITutorAI } from '../../../types/tutorAI'
import { toast } from 'react-toastify';
import { dummy } from './dummy';

interface InitialState {
    tutorAIs: ITutorAI[] | [];
    tutorAI: ITutorAI | {};
    transcript: string,
    query: string,
    explanation: any[]
    imageExplaination: any,
    fullResultData: any,
    uploadExtractKnowledgebase: any,
    total: number;
    params: {};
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

// ** Fetch Client
export const fetchAction = createAsyncThunk(
    'tutorAI/fetch',
    async (id: string) => {
        return { id }
    }
)

// ** Fetch Clients
export const fetchAllAction = createAsyncThunk(
    'tutorAI/fetchAll',
    async (params: DataParams) => {
        const response = await Service.getAll();
        return response.data
    }
)

// ** Add Client
export const addAction = createAsyncThunk(
    'tutorAI/add',
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.add(data);
            dispatch(fetchAllAction(getState().user.params))
            toast.success("Assignment Added successfully!")
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

// ** initiate query session 
export const askInitialQueryAction = createAsyncThunk(
    'tutorAI/add',
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.askInitialQueryService(data);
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
export const generateVisualContentAction = createAsyncThunk(
    'tutorAI/generate-visual-explanation/add',
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.generateVisualContent(data);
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
    'tutorAI/update',
    async ({ id, data }: { id: string, data: ITutorAI }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.update(id, data);
            dispatch(fetchAllAction(getState().user.params))
            toast.success("Assignment updated succesfully!")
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
    'tutorAI/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.delete(id);
            dispatch(fetchAllAction(getState().user.params))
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
    name: 'tutorAI',
    initialState: {
        tutorAIs: [],
        tutorAI: {},
        transcript: '',
        query: '',
        explanation: [],
        imageExplaination: '',
        fullResultData: {},
        uploadExtractKnowledgebase: '',
        total: 0,
        params: {},

    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
        handleEmptyPresentation: (state) => {
            console.log('states clear in tutor ai')
            return {
                ...state,
                tutorAIs: [],
                tutorAI: {},
                transcript: '',
                query: '',
                explanation: [],
                imageExplaination: '',
                fullResultData: {},
                total: 0,
                params: {},
            }
        },
    },
    extraReducers: builder => {
        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const { data } = action.payload;

            state.tutorAIs = data.tutorAIs || []
            state.total = data.tutorAIs.length || 0
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const { id } = action.payload;
            state.tutorAI = state.tutorAIs.find((tutorAI: any) => tutorAI.id === id) || {};
        })
        builder.addCase(askInitialQueryAction.fulfilled, (state, action) => {
            console.log('action.payload...', action.payload)
            const { data } = action?.payload
            console.log('data...', action?.payload)
            state.transcript = data?.reply || ""
        })
        builder.addCase(generateVisualContentAction.fulfilled, (state, action) => {
            console.log('action.payload...', action.payload)
            const { data } = action.payload
            if (data?.visual_steps?.length > 0) {
                state.explanation = [...data?.visual_steps]
            }
        })
    }
})


export const { handleEmptyPresentation } = slice.actions;

export default slice.reducer
