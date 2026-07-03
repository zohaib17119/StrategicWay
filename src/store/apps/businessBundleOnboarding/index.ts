import { Dispatch } from 'redux';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import businessBundleOnboardingServices from 'src/Services/businessBundleOnboarding.service';

interface InitialState {
    addons: any[];
    status: 'pending' | 'error' | 'success' | 'idle';
    verifiedBundleId: string | null;
    verifiedBundleDetails: { name: string; description: string } | null;
}

interface Redux {
    getState: any;
    dispatch: Dispatch<any>;
}

export const verifyUserBundleAction = createAsyncThunk('businessBundleOnboarding/verifyUserBundle', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
        const response = await businessBundleOnboardingServices.verifyUserBundle(data);
        dispatch(slice.actions.handleStatus('success'));
        return response.data;
    } catch (error: any) {
        toast.error(error.response?.data?.message || 'bundle verification failed!');
        dispatch(slice.actions.handleStatus('error'));
        return error.response?.data;
    }
});

export const addBussinessDetailAction = createAsyncThunk('businessBundleOnboarding/addBussinessDetail', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
        const response = await businessBundleOnboardingServices.addBussinessDetail(data);
        dispatch(slice.actions.handleStatus('success'));
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || 'Something went wrong!');
        dispatch(slice.actions.handleStatus('error'));
        return error?.response?.data;
    }
});

export const configureBusinessDomainAndPasswordAction = createAsyncThunk('businessBundleOnboarding/configureBusinessDomainAndPassword', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
        const response = await businessBundleOnboardingServices.configureBusinessDomainAndPassword(data);
        dispatch(slice.actions.handleStatus('success'));
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || 'Something went wrong!');
        dispatch(slice.actions.handleStatus('error'));
        return error?.response?.data;
    }
});

export const AccountCreationProcessAction = createAsyncThunk('businessBundleOnboarding/AccountCreationProcess', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
        const response = await businessBundleOnboardingServices.accountCreationProcess(data);
        dispatch(slice.actions.handleStatus('success'));
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || 'Something went wrong!');
        dispatch(slice.actions.handleStatus('error'));
        return error?.response?.data;
    }
});

export const AcknowledgementOfTermsAndConditionsAction = createAsyncThunk('businessBundleOnboarding/AcknowledgementOfTermsAndConditions', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
        const response = await businessBundleOnboardingServices.acknowledgementOfTermsAndConditions(data);
        dispatch(slice.actions.handleStatus('success'));
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || 'Something went wrong!');
        dispatch(slice.actions.handleStatus('error'));
        return error?.response?.data;
    }
});

export const verifyOnboardingStepAction = createAsyncThunk('businessBundleOnboarding/verifyOnboardingStep', async (data: any, { getState, dispatch }: Redux) => {
    try {
        const response = await businessBundleOnboardingServices.verifyUserIdAndBusinessId(data);
        return response?.data;
    } catch (error: any) {
        return error?.response?.data;
    }
});

export const checkResourceStatusAction = createAsyncThunk('businessBundleOnboarding/checkResourceStatus', async (clientPrefix: string, { getState, dispatch }: Redux) => {
    try {
        const response = await businessBundleOnboardingServices.checkResourceStatus(clientPrefix);
        return response?.data;
    } catch (error: any) {
        return error?.response?.data;
    }
});

export const checkDomainAvailabilityAction = createAsyncThunk('businessBundleOnboarding/checkDomainAvailability', async (data: any, { getState, dispatch }: Redux) => {
    try {
        const response = await businessBundleOnboardingServices.checkDomainAvailability(data);
        return response?.data;
    } catch (error: any) {
        toast.error(error?.response?.data?.message || 'Something went wrong!');
        return error?.response?.data;
    }
});

export const slice = createSlice({
    name: 'businessBundleOnboarding',
    initialState: {
        addons: [],
        status: 'idle',
        verifiedBundleId: null,
        verifiedBundleDetails: null,
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(verifyUserBundleAction.fulfilled, (state, action) => {
            const payload = action.payload as {
                statusCode?: string;
                data?: {
                    id?: string;
                    name?: string;
                    description?: string | null;
                };
            };
            const data = payload?.data;
            state.verifiedBundleId = data?.id ?? null;
            if (payload?.statusCode === '10000' && data) {
                state.verifiedBundleDetails = {
                    name: data?.name,
                    description: data?.description,
                };
            } else {
                state.verifiedBundleDetails = null;
            }
        });
    },
});

export default slice.reducer;
