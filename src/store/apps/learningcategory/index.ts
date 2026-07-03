// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'

import Service from '../../../Services/learningcategory.service'

// ** Types Imports
import { ILearningCategory, ILearningCategoryWithCourses } from '../../../types/learning'

interface InitialState {
    learningcategories: ILearningCategory[],
    learningcategorieswithcourses: ILearningCategoryWithCourses[],
    learningcategory: ILearningCategory,
    total: number;
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

// ** Single Fetch Action
export const fetchAction = createAsyncThunk(
    'learningcategory/fetch',
    async (id: string) => {
        const response = await Service.getById(id);
        return response.data
    }
)

// ** Fetch Action
export const fetchAllAction = createAsyncThunk(
    'learningcategory/fetchAll',
    async () => {
        const response = await Service.getAll();
        return response.data
    }
)

// ** Fetch Action
export const fetchAllWithSuperAdminAction = createAsyncThunk(
    'learningcategory/fetchAll',
    async () => {
        const response = await Service.getAllWithSuperAdmin();
        return response.data
    }
)

// ** Fetch Action
export const fetchAllWithCourseAction = createAsyncThunk(
    'learningcategory/fetchAllWithCourse',
    async () => {
        const response = await Service.getAllWithCourses();
        return response.data
    }
)

// ** Add Action
export const addAction = createAsyncThunk(
    'learningcategory/add',
    async (data: { name: string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.add(data);
            toast.success(response.data.message)
            dispatch(slice.actions.handleStatus('success'))
            dispatch(fetchAllAction())
            dispatch(fetchAllWithCourseAction())
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Update Action
export const updateAction = createAsyncThunk(
    'learningcategory/update',
    async ({ id, data }: { id: string, data: { name: string } }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.update(id, data);
            toast.success("Survey updated succesfully!")
            dispatch(slice.actions.handleStatus('success'))
            dispatch(fetchAllAction())
            dispatch(fetchAllWithCourseAction())
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)

// ** Delete Action
export const deleteAction = createAsyncThunk(
    'learningcategory/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.delete(id);
            toast.success(response.data.message)
            dispatch(slice.actions.handleStatus('success'))
            dispatch(fetchAllAction())
            dispatch(fetchAllWithCourseAction())
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const slice = createSlice({
    name: 'learningcategory',
    initialState: {
        learningcategories: [],
        learningcategorieswithcourses: [],
        learningcategory: {},
        total: 0,
        status: "idle"
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
        handleLearningCategories: (state, action) => {
            return { ...state, learningcategorieswithcourses: action.payload }
        },
    },
    extraReducers: builder => {
        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const { result, count } = action.payload.data;

            state.learningcategories = result || []
            state.total = count || 0
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const data = action.payload;
            return { ...state, learningcategory: data.data }
        })
        builder.addCase(fetchAllWithCourseAction.fulfilled, (state, action) => {
            const { result } = action.payload.data;
            return { ...state, learningcategorieswithcourses: result }
        })

    }
})

export default slice.reducer

export const { handleLearningCategories } = slice.actions
