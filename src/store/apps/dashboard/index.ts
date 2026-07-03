// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

// ** Types Imports
import DashboardService from 'src/Services/dashboard.service';
import { IDashboardAnalyzeDataPayload, IeNPS, INPS } from 'src/types/dashboard';

interface InitialState {
    eNPS: IeNPS,
    NPS: INPS,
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


export const getAlleNPSAction = createAsyncThunk('employeeDashboard/fetchAlleNPS', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await DashboardService.geteENPSScore(data);
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const getAllNPSAction = createAsyncThunk('customerDashboard/fetchAllNPS', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await DashboardService.getNPSScore();
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const getAnalyzeResultsAction = createAsyncThunk('customerDashboard/fetchDashboardAnalyze',async (data: IDashboardAnalyzeDataPayload, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'));
        try {
            const response = await DashboardService.fetchDashboardAnalyze(data);
            dispatch(slice.actions.handleStatus('success'));
            return response?.data;
        } catch (error: any) {
            toast.error(error.response.data.message || 'Something went wrong!');
            dispatch(slice.actions.handleStatus('error'));
            throw error;
        }
    }
);

// @ts-ignore 
const allNpsDefaultValues = {
    promotor: 0,
    passive: 0,
    detractor: 0,
    questionName: "nps",
    AvgNpsScore: 0,
    promotorPercent: 0,
    detractorPercent: 0,
    passivePercent: 0,
    NpsScore: 0
}

export const slice = createSlice({
    name: 'dashboard',
    initialState: {
        status: "idle",
        eNPS: {},
        NPS: { ...allNpsDefaultValues },
        total: 0,
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
    },
    extraReducers: builder => {
        builder.addCase(getAlleNPSAction.fulfilled, (state, action) => {
            const { data } = action?.payload
            state.eNPS = data?.result[0] || {};
        });
        builder.addCase(getAllNPSAction.fulfilled, (state, action) => {
            const { data } = action?.payload
            state.NPS = data || {};
        });

    }

})

export default slice.reducer