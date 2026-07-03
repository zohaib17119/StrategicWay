

// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import FeatureService from '../../../Services/feature.service'

// ** Types Imports
import { IFeature } from '../../../types/feature'
import { toast } from 'react-toastify';

interface InitialState {
    features: IFeature[] | [];
    feature: IFeature | {};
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
    'feature/fetch',
    async (id: string) => {
        return { id }
    }
)

// ** Fetch Clients
export const fetchAllAction = createAsyncThunk(
    'feature/fetchAll',
    async (params: DataParams) => {
        const response = await FeatureService.getAllByBusiness();
        return response.data
    }
)

// ** Add Client
export const addAction = createAsyncThunk(
    'feature/add',
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await FeatureService.add(data);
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

// ** Add Client
export const updateAction = createAsyncThunk(
    'feature/update',
    async ({ id, data }: { id: string, data: IFeature }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await FeatureService.update(id, data);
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
    'feature/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await FeatureService.delete(id);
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
    name: 'feature',
    initialState: {
        features: [],
        feature: {},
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
            const { data } = action.payload;

            state.features = data || []
            state.total = data.length || 0
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const { id } = action.payload;
            state.feature = state?.features?.find((feature: any) => feature.id === id) || {};
        })
    }
})

export default slice.reducer
