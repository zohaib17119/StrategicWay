import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import GoalServices from '../../../Services/goal.service'
import { toast } from 'react-toastify'
import { handleIsFetched } from '../Taskapi';
import { DateFilter, Pagination } from 'src/types/api';
import { IGoalStatus, IIGoalWithTaskApi } from 'src/types/goal';

interface GlobalState {
    department: [];
    goalAll: [];
    goalAllDropdown: [];
    goalRecommendation: [];
    goalWithTask: IIGoalWithTaskApi
    status: 'pending' | 'error' | 'success' | 'idle';
    goalStatus: 'pending' | 'error' | 'success' | 'idle';
    graphStatus: 'pending' | 'error' | 'success' | 'idle';
    createStatus: 'pending' | 'error' | 'success' | 'idle';
    stats: IGoalStatus;
    total: number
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

export const DepartmentFetchAction = createAsyncThunk(
    'department',
    async (dispatch: Dispatch) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await GoalServices.getDepartment();
            dispatch(slice.actions.handleDepartment(response.data.data))
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)
export const GoalAllFetchAction = createAsyncThunk(
    'goalAll',
    async (pagination: Pagination, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleGoalStatus('pending'))
        try {
            const response = await GoalServices.getAllGoal(pagination);
            dispatch(slice.actions.handleAllGoal(response.data.data))
            dispatch(slice.actions.handleGoalStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleGoalStatus('error'))
        }
    }
)
export const GoalAllForDropdownFetchAction = createAsyncThunk(
    'fetchall/dropdown',
    async (data: any, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await GoalServices.getAllForDropdownGoal();
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)
export const GoalRecommendationFetchAction = createAsyncThunk(
    'goalRecommendation',
    async (id: string, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await GoalServices.getById(id);
            dispatch(slice.actions.handleGoalRexommendation(response.data.data))
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
        }
    }
)
export const GoalWithTaskFetchAction = createAsyncThunk(
    'goalWithTask',
    async ({ id, pagination }: { id: string, pagination: Pagination }, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await GoalServices.goalWithTask(id, pagination);
            dispatch(slice.actions.handleGoalWithTask(response.data.data))
            dispatch(slice.actions.handleStatus('success'))
            return response.data
        } catch (error: any) {
            console.log(error, 'response')
            dispatch(slice.actions.handleStatus('error'))
        }

    }
)
export const CreateGoalWithTask = createAsyncThunk(
    'createGoal',
    async ({ data, alert = true }: { data: any, alert?: boolean }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleCreateStatusStatus('pending'))
        try {
            const response = await GoalServices.createGoal(data);
            if (alert) {
                toast.success(response.data.message)
            }
            dispatch(handleIsFetched()) //refetch tasks on sidebar
            dispatch(slice.actions.handleCreateStatusStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleCreateStatusStatus('error'))
        }
    }
)

export const CreatePresentaionGoalWithTask = createAsyncThunk(
    'createGoal',
    async ({ data, }: { data: any }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleCreateStatusStatus('pending'))
        try {
            const response = await GoalServices.presentationGoalWithTask(data);
            dispatch(slice.actions.handleCreateStatusStatus('success'))
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleCreateStatusStatus('error'))
        }
    }
)

export const DeleteGoalAction = createAsyncThunk(
    'DeleteTaskdata',
    async (ids: string[], { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await GoalServices.deleteGoal({ ids });
            dispatch(slice.actions.handleStatus('success'))

            if (getState().auth.permission['tasksAdmin']) {
                dispatch(GoalAllFetchAction({ page: 1, limit: 6, query: '' }))
            } else {
                dispatch(GoalAllFetchActionUser({ page: 1, limit: 6, query: '' }))
            }

            toast.success(response.data.message)
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            toast.error(error.response.data.message || "Something went wrong!")
        }
    }
)
export const DeleteTaskdata = createAsyncThunk(
    'DeleteTaskdata',
    async (id: string, { dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await GoalServices.deleteTask(id);
            dispatch(slice.actions.handleStatus('success'))
            toast.success(response.data.message)
            dispatch(handleIsFetched()) //refetch tasks on sidebar
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            toast.error(error.response.data.message || "Something went wrong!")
        }
    }
)
export const GetGoalsStats = createAsyncThunk(
    'goalstats',
    async (date: DateFilter, { dispatch }: Redux) => {
        dispatch(slice.actions.handleGraphStatus('pending'))
        try {
            const response = await GoalServices.getGoalStats(date);
            dispatch(slice.actions.handleGraphStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleGraphStatus('error'))
            toast.error(error.response.data.message || "Something went wrong!")
        }
    }
)

export const GetUserGoalsStats = createAsyncThunk(
    'goalstats',
    async (date: DateFilter, { dispatch }: Redux) => {
        dispatch(slice.actions.handleGraphStatus('pending'))
        try {
            const response = await GoalServices.getUserGoalStats(date);
            dispatch(slice.actions.handleGraphStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleGraphStatus('error'))
            toast.error(error.response.data.message || "Something went wrong!")
        }
    }
)

export const EditGoalAction = createAsyncThunk(
    'EditGoalAction',
    async ({ id, data }: { id: string, data: any }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await GoalServices.editGoal(id, data);
            dispatch(slice.actions.handleStatus('success'))

            if (getState().auth.permission['tasksAdmin']) {
                dispatch(GoalAllFetchAction({ page: 1, limit: 6, query: '' }))
            } else {
                dispatch(GoalAllFetchActionUser({ page: 1, limit: 6, query: '' }))
            }

            toast.success(response.data.message)
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            toast.error(error.response.data.message || "Something went wrong!")
        }
    }
)

export const EditTaskData = createAsyncThunk(
    'EditTaskData',
    async ({ id, UpdateData }: { id: string, UpdateData: any }, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await GoalServices.editTask(id, UpdateData);
            dispatch(slice.actions.handleStatus('success'))
            dispatch(handleIsFetched()) //refetch tasks on sidebar
            toast.success(response.data.message)
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            toast.error(error.response.data.message || "Something went wrong!")
        }
    }
)



export const CreateTask = createAsyncThunk(
    'CreateTask',
    async (data: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await GoalServices.createTask(data);
            toast.success(response.data.message)
            dispatch(slice.actions.handleStatus('success'))
            dispatch(handleIsFetched()) //refetch tasks on sidebar
            return response.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


// USER ACTIONS
export const GoalAllFetchActionUser = createAsyncThunk(
    'user_goalAll',
    async (pagination: { page: number, limit: number, query: string, type?: string, startDate?: string, endDate?: string, userId?: string }, { dispatch }: { dispatch: Dispatch }) => {
        dispatch(slice.actions.handleGoalStatus('pending'))
        try {
            const response = await GoalServices.getAllGoalUser(pagination);
            dispatch(slice.actions.handleAllGoal(response.data.data))
            dispatch(slice.actions.handleGoalStatus('success'))
            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleGoalStatus('error'))
        }
    }
)

export const slice = createSlice({
    name: 'goal',
    initialState: {
        department: [],
        goalAll: [],
        goalAllDropdown: [],
        stats: {},
        goalRecommendation: [],
        goalWithTask: {},
        total: 0,
        graphStatus: "idle",
        status: "idle",
        createStatus: "idle",
    } as GlobalState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
        handleGraphStatus: (state, action) => {
            state.graphStatus = action.payload;
        },
        handleCreateStatusStatus: (state, action) => {
            state.createStatus = action.payload;
        },
        handleDepartment: (state, action) => {
            return { ...state, department: action.payload }
        },
        handleAllGoal: (state, action) => {
            return { ...state, goalAll: action.payload.result, total: action.payload.count }
        },
        handleGoalStatus: (state, action) => {
            state.goalStatus = action.payload;
        },
        handleGoalRexommendation: (state, action) => {
            return { ...state, goalRecommendation: action.payload }
        },
        handleGoalWithTask: (state, action) => {
            return { ...state, goalWithTask: action.payload }
        },
        handleEmptyGoal: (state, action) => {
            return { ...state, goalWithTask: action.payload }
        }
    },
    extraReducers: builder => {
        builder.addCase(GetGoalsStats.fulfilled, (state, action) => {
            const { data } = action.payload
            return { ...state, stats: data }
        })

        builder.addCase(GoalAllForDropdownFetchAction.fulfilled, (state, action) => {
            const { data } = action.payload
            return { ...state, goalAllDropdown: data?.result || [] }
        })
    }
})

const { handleEmptyGoal } = slice.actions

export default slice.reducer

export { handleEmptyGoal }
