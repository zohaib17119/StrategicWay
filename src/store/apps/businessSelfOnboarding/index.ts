// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import { toast } from 'react-toastify';

import businessSelfOnboardingServices from 'src/Services/businessSelfOnboarding.service'


// ** Types Imports

interface InitialState {
    guestData: any;
    addons: any[];
    status: 'pending' | 'error' | 'success' | 'idle';
    verifiedPlanId: string | null;
    verifiedPlanDetails: { name: string; description: string } | null;
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

export const verifyUserPlanAction = createAsyncThunk('businessSelfOnboarding/verifyUserPlan', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await businessSelfOnboardingServices.verifyUserPlan(data);
        dispatch(slice.actions.handleStatus('success'))
        return response.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "plan verification failed!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})
export const addBussinessDetailAction = createAsyncThunk('businessSelfOnboarding/addBussinessDetail', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await businessSelfOnboardingServices.addBussinessDetail(data);
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error?.response?.data;
    }
})
export const getAllAddonsAction = createAsyncThunk('businessSelfOnboarding/getAllAddons', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await businessSelfOnboardingServices.getAllAddons();
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error?.response?.data;
    }
})
export const configureBusinessDomainAndPasswordAction = createAsyncThunk('businessSelfOnboarding/configureBusinessDomainAndPassword', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await businessSelfOnboardingServices.configureBusinessDomainAndPassword(data);
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error?.response?.data;
    }
})
export const checkDomainAvailabilityAction = createAsyncThunk('businessSelfOnboarding/checkDomainAvailability', async (data: any, { getState, dispatch }: Redux) => {
    try {
        const response = await businessSelfOnboardingServices.checkDomainAvailability(data);
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong!")
        return error?.response?.data;
    }
})
export const AccountCreationProcessAction = createAsyncThunk('businessSelfOnboarding/AccountCreationProcess', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await businessSelfOnboardingServices.accountCreationProcess(data);
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error?.response?.data;
    }
})
export const AcknowledgementOfTermsAndConditionsAction = createAsyncThunk('businessSelfOnboarding/AcknowledgementOfTermsAndConditions', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await businessSelfOnboardingServices.acknowledgementOfTermsAndConditions(data);
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error?.response?.data;
    }
})
export const verifyOnboardingStepAction = createAsyncThunk('businessSelfOnboarding/verifyOnboardingStep', async (data: any, { getState, dispatch }: Redux) => {
    try {
        const response = await businessSelfOnboardingServices.verifyUserIdAndBusinessId(data);
        return response?.data;
    } catch (error: any) {
        return error?.response?.data;
    }
})

export const checkResourceStatusAction = createAsyncThunk('businessSelfOnboarding/checkResourceStatus', async (clientPrefix: string, { getState, dispatch }: Redux) => {
    try {
        const response = await businessSelfOnboardingServices.checkResourceStatus(clientPrefix);
        return response?.data;
    } catch (error: any) {
        return error?.response?.data;
    }
})


// @ts-ignore //a
export const slice = createSlice({
    name: 'businessSelfOnboarding',
    initialState: {
        addons: [],
        status: 'idle',
        verifiedPlanId: null,
        verifiedPlanDetails: null,
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
    },
    extraReducers: builder => {
        builder.addCase(getAllAddonsAction.fulfilled, (state, action) => {
            const { data: { records } } = action.payload
            state.addons = records || [];
        })
        builder.addCase(verifyUserPlanAction.fulfilled, (state, action) => {
            const payload = action.payload as { statusCode?: string; data?: { id?: string; name?: string; planName?: string; description?: string; planDescription?: string } };
            const data = payload?.data;
            state.verifiedPlanId = data?.id ?? null;
            if (payload?.statusCode === '10000' && data) {
                state.verifiedPlanDetails = {
                    name: data.name ?? data.planName ?? 'Your plan',
                    description: data.description ?? data.planDescription ?? '',
                };
            } else {
                state.verifiedPlanDetails = null;
            }
        })
    }

})

export default slice.reducer