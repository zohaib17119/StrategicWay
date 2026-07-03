// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'

import Service from '../../../Services/surveytemplate.service'
import SurveyCategory from "../../../Services/surveycategory.service"
// ** Types Imports
import { ISurveyTemplate, ISurveyTemplateWithCategories } from '../../../types/survey'

interface InitialState {
    surveytemplates: ISurveyTemplateWithCategories[],
    surveytemplate: ISurveyTemplate,
    total: number;
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

// ** Single Fetch Action
export const fetchAction = createAsyncThunk(
    'surveytemplate/fetch',
    async (id: string) => {
        const response = await Service.getById(id);
        return response.data
    }
)

// ** Fetch Action
export const fetchAllAction = createAsyncThunk(
    'surveytemplate/fetchAll',
    async () => {
        const response = await Service.getAll();
        return response.data
    }
)

// ** Add Action
export const addAction = createAsyncThunk(
    'surveytemplate/add',
    async (data: ISurveyTemplate, { getState, dispatch }: Redux) => {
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
    async ({ id, data }: { id: string, data: ISurveyTemplate }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.update(id, data);
            toast.success("Survey Template updated succesfully!")
            dispatch(slice.actions.handleStatus('success'))
            dispatch(fetchAction(id))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Update Action
export const updateCategoryAction = createAsyncThunk(
    'surveytemplate/update',
    async ({ id, data }: { id: string, data: { surveyCategoryId: string } }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.updateCategory(id, data);
            toast.success("Category Updated Successfully!")
            dispatch(slice.actions.handleStatus('success'))
            dispatch(fetchAction(id))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Delete Action
export const deleteAction = createAsyncThunk(
    'surveytemplate/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.delete(id);
            await SurveyCategory.getAllWithTemplates()
            toast.success(response.data.message)
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const slice = createSlice({
    name: 'surveytemplate',
    initialState: {
        surveytemplates: [],
        surveytemplate: {},
        total: 0,
        status: "idle"
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
        //reset surveytemplate state
        // @ts-ignore
        handleEmptyTemplate: (state) => {
            return { ...state, surveytemplate: {} }
        },
    },
    extraReducers: builder => {
        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const { result } = action.payload.data;

            state.surveytemplates = result || []
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const data = action.payload;
            return { ...state, surveytemplate: data.data }
        })

    }
})
// @ts-ignore
export const { handleEmptyTemplate } = slice.actions;
// @ts-ignore
export default slice.reducer