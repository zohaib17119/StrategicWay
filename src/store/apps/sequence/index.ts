// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

// ** Types Imports
import SequenceService from 'src/Services/sequence.service';
import { ISequence } from 'src/types/sequence';

interface InitialState {
    sequences: ISequence[],
    sequence: any,
    total: number,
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


export const getAllSeqeuenceAction = createAsyncThunk('sequence/fetchAll', async (query: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SequenceService.getAll(query);
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})
export const getSeqeuenceDetailAction = createAsyncThunk('sequence/fetchbyid', async ({ id, pageReload = true }: { id: string, pageReload?: boolean }, { getState, dispatch }: Redux) => {
    { pageReload ? dispatch(slice.actions.handleStatus('pending')) : null }
    try {
        const response = await SequenceService.getById(id);
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})
// ** Add Sequence
export const addSequenceAction = createAsyncThunk('sequence/add', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SequenceService.add(data);
        dispatch(slice.actions.handleStatus('success'))
        toast.success(response.data.message)
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

// ** Update Sequence
export const UpdateSequenceAction = createAsyncThunk('sequence/update', async ({ data, id }: { data: any, id: any }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SequenceService.update(data, id);
        dispatch(slice.actions.handleStatus('success'))
        toast.success(response.data.message)
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

// ** Delete Sequence
export const DeleteSequenceAction = createAsyncThunk('sequence/delete', async (id: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SequenceService.delete(id);
        dispatch(slice.actions.handleStatus('success'))
        toast.success(response.data.message)
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

// @ts-ignore 
export const slice = createSlice({
    name: 'sequence',
    initialState: {
        status: "idle",
        sequences: [],
        sequence: {},
        total: 0
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
    },
    extraReducers: builder => {
        builder.addCase(getAllSeqeuenceAction.fulfilled, (state, action) => {
            const { result, count } = action?.payload?.data;
            state.sequences = result || [];
            state.total = count || 0;
        });
        builder.addCase(getSeqeuenceDetailAction.fulfilled, (state, action) => {
            const { data } = action?.payload;
            state.sequence = data || {};
        });

    }

})

export default slice.reducer