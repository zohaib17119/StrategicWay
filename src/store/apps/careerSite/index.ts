

// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import Service from '../../../Services/careerSite.service'

// ** Types Imports
import { ICareerSite } from '../../../types/careerSite'
import { toast } from 'react-toastify';

interface InitialState {
    careerSites: ICareerSite[] | [];
    careerSite: ICareerSite | {};
    total: number;
    params: {};
    status: 'pending' | 'error' | 'success' | 'idle';
    templates: any,
    templatesTotal: number,
    accountDetails: {},
    careerSitePermission: []
    applicationData:[]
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
    'careerSite/fetch',
    async (id: string) => {
        return { id }
    }
)

// ** Fetch Clients
export const fetchAllAction = createAsyncThunk(
    'careerSite/fetchAll',
    async (params: DataParams) => {
        const response = await Service.getAll();
        return response.data
    }
)

export const fetchAllCareerSiteAction = createAsyncThunk(
    'careerSite/fetchAll/careerSites',
    async () => {
        const response = await Service.getAllSite();
        return response.data
    }
)

export const fetchAllCareerSiteTemplatesAction = createAsyncThunk(
    'careerSite/fetchAll/Templates',
    async () => {
        const response = await Service.getAllCareerSiteTemplate();
        return response.data
    }
)

export const fetchAccountDetailsAction = createAsyncThunk(
    'careerSite/fetch/AccountDetails',
    async () => {
        const response = await Service.getAccountDetails();
        return response.data
    }
)

export const fetchPermissionDetailsAction = createAsyncThunk(
    'careerSite/fetch/PermissionDetails',
    async () => {
        const response = await Service.getCareerSitePermissionDetails();
        return response.data
    }
)

export const fetchApplicationsDetailsAction = createAsyncThunk(
    'careerSite/fetch/ApplicationsDetails',
    async () => {
        const response = await Service.getCareerSiteApplicationsDetails();
        return response.data
    }
)

// ** Add Client
export const addAction = createAsyncThunk(
    'careerSite/add',
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            
            const response = await Service.add(data);
            dispatch(fetchAllCareerSiteAction())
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

export const getSSOLinkAction = createAsyncThunk(
    'careerSite/getSSOLink',
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.getSSOLink(data);
            dispatch(fetchAllCareerSiteAction())
            toast.success("Get SSO Link successfully!")
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const addPermissionAction = createAsyncThunk(
    'careerSite/addPermission',
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.addPermission(data);
            dispatch(fetchAllCareerSiteAction())
            toast.success("Permission send successfully!")
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const acceptPermission = createAsyncThunk(
    'careerSite/acceptPermission',
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.acceptPermission(data);
            dispatch(fetchPermissionDetailsAction())
            toast.success("Accept Permission successfully!")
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
    'careerSite/update',
    async ({ id, data }: { id: string, data: ICareerSite }, { getState, dispatch }: Redux) => {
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
    'careerSite/delete',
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
    name: 'careerSite',
    initialState: {
        careerSites: [],
        careerSite: {},
        total: 0,
        params: {},
        templates: [],
        templatesTotal: 0,
        accountDetails: {},
        careerSitePermission: [],
        applicationData: []
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
    },
    extraReducers: builder => {
        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const { data } = action.payload;

            state.careerSites = data.careerSites || []
            state.total = data.careerSites.length || 0
        })
        builder.addCase(fetchAllCareerSiteAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.careerSites = data.allSites || []
            state.total = data.allSites.length || 0
        })
        builder.addCase(fetchPermissionDetailsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.careerSitePermission = data || []
        })
        builder.addCase(fetchAllCareerSiteTemplatesAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.templates = data.templates || []
            state.templatesTotal = data.templates.length || 0
        })

        builder.addCase(fetchAccountDetailsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.accountDetails = data || []
            
        })
        builder.addCase(fetchApplicationsDetailsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.applicationData = data || []
            
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const { id } = action.payload;
            state.careerSite = state.careerSites.find((careerSite: any) => careerSite.id === id) || {};
        })
    }
})

export default slice.reducer
