

// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import RoleService from '../../../Services/role.service'

// ** Types Imports
import { IRole } from '../../../types/role'
import { toast } from 'react-toastify';

interface InitialState {
    roles: IRole[] | [];
    role: IRole | {};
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
    'role/fetch',
    async (id: string) => {
        return { id }
    }
)

// ** Fetch Clients
export const fetchAllAction = createAsyncThunk(
    'role/fetchAll',
    async () => {
        const response = await RoleService.getAll();
        return response.data
    }
)



// ** Fetch Clients
export const fetchAllActionByBusinessId = createAsyncThunk(
    'role/byBusinessId/fetchAll',
    async (id:string) => {
        const response = await RoleService.getAllgetRolesByBusinessId(id);
        return response.data
    }
)

// ** Add Client
export const addAction = createAsyncThunk(
    'role/add',
    async (data: { [key: string]: number | string }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await RoleService.add(data);
            dispatch(fetchAllAction())
            toast.success("New Role Added successfully!")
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
    'role/update',
    async ({ id, data }: { id: string, data: IRole }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await RoleService.update(id, data);
            dispatch(fetchAllAction())
            toast.success("Role updated succesfully!")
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
    'role/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await RoleService.delete(id);
            dispatch(fetchAllAction())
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
    name: 'role',
    initialState: {
        roles: [],
        role: {},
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

            state.roles = data || []
            state.total = data.length || 0
        })
        builder.addCase(fetchAction.fulfilled, (state, action) => {
            const { id } = action.payload;
            state.role = state.roles.find((role: any) => role.id === id) || {};
        })
        builder.addCase(fetchAllActionByBusinessId.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.roles = data || []
            state.total = data.length || 0
        })
    }
})

export default slice.reducer
