// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import { toast } from 'react-toastify';

import DepartmentServices from 'src/Services/department.service';

// ** Types Imports
import { IDepartment, IDepartmentAPI } from 'src/types/department';
import { IUser } from 'src/types/auth';

interface InitialState {
    departments: IDepartmentAPI[];
    department: IDepartmentAPI;
    usersAccociated: IUser[]
    deletedDepartments: IDepartmentAPI[];
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

// ** Fetch Clients
export const fetchAllDepartmentsAction = createAsyncThunk(
    'department/fetchAll',
    async () => {
        const response = await DepartmentServices.getAll();
        return response.data
    }
)

// ** Fetch Department
export const fetchOneDepartmentAction = createAsyncThunk(
    'department/fetchOne',
    async (userId: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await DepartmentServices.getById(userId)
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// ** Fetch Users By Department ID
export const getUsersByDepartmentIdAction = createAsyncThunk(
    'department/user/fetchAll',
    async (id: string) => {
        const response = await DepartmentServices.getUserByDeptId(id);
        return response.data
    }
)

// ** Add Department
export const addDepartmenteAction = createAsyncThunk(
    'department/add',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await DepartmentServices.add(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// ** Update Profile New API
export const updateDepartmentAction = createAsyncThunk(
    'department/update',
    async ({ id, data }: { id: string, data: IDepartment }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await DepartmentServices.update(id, data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// ** delete users by admin
export const deleteDepartmentAction = createAsyncThunk(
    'department/delete',
    async (id: string, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await DepartmentServices.delete(id);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



// ** Fetch Deleted Departments
export const fetchDeletedDepartmentsAction = createAsyncThunk(
    'department/deleted/fetchAll',
    async () => {
        const response = await DepartmentServices.getDeletedDepartments();
        return response.data
    }
)


// ** restore department Action
export const restoreDepartmentAction = createAsyncThunk(
    'department/restore',
    async (data: string[], { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await DepartmentServices.restore(data);
            if (response) {
                toast.success(response.data.message || "Success")
            }
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const slice = createSlice({
    name: 'department',
    initialState: {
        departments: [],
        department: {},
        usersAccociated: [],
        deletedDepartments: [],
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        }
    },
    extraReducers: builder => {
        builder.addCase(fetchAllDepartmentsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.departments = data || []
        })
        builder.addCase(fetchOneDepartmentAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.department = data || []
        })
        builder.addCase(getUsersByDepartmentIdAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.usersAccociated = data || []
        })
        // get deleted department
        builder.addCase(fetchDeletedDepartmentsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.deletedDepartments = data || []
        })

    }
})

export default slice.reducer
