// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'

import Service from '../../../Services/surveycategory.service'

// ** Types Imports
import { ISurveyCategory, ISurveyCategoryWithTemplates } from '../../../types/survey'

interface InitialState {
    surveycategories: ISurveyCategory[],
    surveycategoriestemplates: ISurveyCategoryWithTemplates[],
    surveycategory: ISurveyCategory,
    total: number;
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

// ** Single Fetch Action
export const fetchAction = createAsyncThunk(
    'surveycategory/fetch',
    async (id: string) => {
        const response = await Service.getById(id);
        return response.data
    }
)

// ** Fetch Action
export const fetchAllAction = createAsyncThunk(
    'surveycategory/fetchAll',
    async () => {
        const response = await Service.getAll();
        return response.data
    }
)

// ** Fetch Action
export const fetchAllWithTemplatesAction = createAsyncThunk(
    'surveycategory/fetchAllWithTemplates',
    async () => {
        const response = await Service.getAllWithTemplates();
        return response.data
    }
)

// ** Add Action
export const addAction = createAsyncThunk(
    'surveycategory/add',
    async (data: { name: string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.add(data);
            toast.success(response.data.message)
            dispatch(slice.actions.handleStatus('success'))
            dispatch(fetchAllAction())
            dispatch(fetchAllWithTemplatesAction())
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Update Action
export const updateAction = createAsyncThunk(
    'surveycategory/update',
    async ({ id, data }: { id: string, data: { name: string } }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.update(id, data);
            toast.success("Survey Category updated succesfully!")
            dispatch(slice.actions.handleStatus('success'))
            dispatch(fetchAllAction())
            dispatch(fetchAllWithTemplatesAction())
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Delete Action
export const deleteAction = createAsyncThunk(
    'surveycategory/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.delete(id);
            toast.success(response.data.message)
            dispatch(slice.actions.handleStatus('success'))
            dispatch(fetchAllAction())
            dispatch(fetchAllWithTemplatesAction())
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const slice = createSlice({
    name: 'surveycategory',
    initialState: {
        surveycategories: [],
        surveycategoriestemplates: [],
        surveycategory: {},
        total: 0,
        status: "idle"
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
        handleSurveyCategories: (state, action) => {
            return { ...state, surveycategoriestemplates: action.payload }
        },

    },
    extraReducers: builder => {
        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const { result, count } = action.payload.data;

            state.surveycategories = result || []
            state.total = count || 0
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const data = action.payload;
            return { ...state, surveytemplate: data.data }
        })
        builder.addCase(fetchAllWithTemplatesAction.fulfilled, (state, action) => {
            const data = action.payload;
            return { ...state, surveycategoriestemplates: data.data.result }
        })

    }
})

export default slice.reducer

export const { handleSurveyCategories } = slice.actions