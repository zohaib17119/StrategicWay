// ** Redux Imports
import { Dispatch } from 'redux';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

import SalesAssistantService from '../../../Services/salesassistant.service';

// ** Types Imports
import { ICallDetail } from 'src/types/salesAssistant';
import { Pagination } from 'src/types/api';

interface InitialState {
    salesAssistants: ICallDetail[];
    salesAssistant: ICallDetail[];
    total: number;
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any;
    dispatch: Dispatch<any>;
}

// ** Fetch All Sales Assistants Action
export const fetchAllSalesAssistantsAction = createAsyncThunk(
    'salesassistant/fetchAll',
    async (pagination: Pagination, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await SalesAssistantService.getAll(pagination);
            dispatch(slice.actions.handleStatus('success'));
            return response?.data;
        } catch (error) {
            dispatch(slice.actions.handleStatus('error'));
            toast.error('Error fetching sales assistants');
        }
    }
);

// ** Fetch Sales Assistant By ID Action
export const fetchSalesAssistantByIdAction = createAsyncThunk(
    'salesassistant/fetchById',
    async (salesAssistantId: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await SalesAssistantService.getById(salesAssistantId);
            dispatch(slice.actions.handleStatus('success'));
            return response.data;
        } catch (error) {
            dispatch(slice.actions.handleStatus('error'));
            toast.error('Error fetching sales assistant');
        }
    }
);

// ** Create Sales Assistant Action
export const createSalesAssistantAction = createAsyncThunk(
    'salesassistant/create',
    async (data: ICallDetail, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await SalesAssistantService.create(data);
            toast.success('Sales assistant created successfully');
            dispatch(slice.actions.handleStatus('success'));
            return response.data;
        } catch (error) {
            dispatch(slice.actions.handleStatus('error'));
            toast.error('Error creating sales assistant');
        }
    }
);

// ** Update Sales Assistant Action
export const updateSalesAssistantAction = createAsyncThunk(
    'salesassistant/update',
    async ({ salesAssistantId, data }: { salesAssistantId: string, data: ICallDetail }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await SalesAssistantService.update(salesAssistantId, data);
            toast.success('Sales assistant updated successfully');
            dispatch(slice.actions.handleStatus('success'));
            return response.data;
        } catch (error) {
            dispatch(slice.actions.handleStatus('error'));
            toast.error('Error updating sales assistant');
        }
    }
);

export const slice = createSlice({
    name: 'salesassistant',
    initialState: {
        salesAssistants: [],
        salesAssistant: [],
        total: 0,
        status: 'idle'
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload };
        },
    },
    extraReducers: builder => {
        builder.addCase(fetchAllSalesAssistantsAction.fulfilled, (state, action) => {
            //@ts-ignore
            const { data, count } = action?.payload?.data;
            state.salesAssistants = data || [];
            state.total = count || 0;
        });
        builder.addCase(fetchSalesAssistantByIdAction.fulfilled, (state, action) => {
            const {data} = action.payload;
            // @ts-ignore
            state.salesAssistant = data || [];
        });
    }
});

export default slice.reducer;
