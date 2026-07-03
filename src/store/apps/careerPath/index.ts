// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

// ** Types Imports
import CareerPathService from 'src/Services/careerPath.service';
import { ICareerPath } from 'src/types/careerPath';

interface InitialState {
    aiRecommendCareerPath: [],
    aiCareerPathTask: [],
    total: number,
    status: 'pending' | 'error' | 'success' | 'idle';
    career: ICareerPath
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

export const getAllCareerPathAiRecommendationAction = createAsyncThunk('careerPath/fetchAllAiRecommendation', async (body: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await CareerPathService.getAllAiRecommendation(body);
        dispatch(slice.actions.handleStatus('success'))
        if (response?.data?.success === false) {
            toast.error("Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
        else {
            return response?.data;
        }
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const getAllChangeCareerPathAiRecommendationAction = createAsyncThunk('careerPath/fetchAllChangeCareerPathAiRecommendation', async (body: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await CareerPathService.getAllChangeCareerPathAiRecommendation(body);
        dispatch(slice.actions.handleStatus('success'))
        if (response?.data?.success === false) {
            toast.error("Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
        else {
            return response?.data;
        }
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const addCareerJobLevelsAction = createAsyncThunk('careerPath/addCareerJobLevels', async (body: any, { getState, dispatch }: Redux) => {
    try {
        const response = await CareerPathService.addCareerJobLevels(body);
        dispatch(slice.actions.handleStatus('success'))
        if (response?.data?.success === false) {
            toast.error("Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
        else {
            return response?.data;
        }
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const getAllCareerPathLevelsAction = createAsyncThunk('careerPath/getCareerJobLevels', async (body: any, { getState, dispatch }: Redux) => {
    try {
        const response = await CareerPathService.getCareerJobLevels();
        dispatch(slice.actions.handleStatus('success'))
        return response?.data?.data;
    } catch (error: any) {
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const getAllCareerPathAiTaskAction = createAsyncThunk('careerPath/fetchAllAiTask', async (body: any, { getState, dispatch }: Redux) => {
    try {
        const response = await CareerPathService.getAllAiTask(body);
        dispatch(slice.actions.handleStatus('success'))
        if (response?.data?.success === false) {
            toast.error("Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
        else {
            return response?.data;
        }
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})
export const updateCareerPathAction = createAsyncThunk('careerPath/updateCareer', async ({ data, id }: { data: any, id: string }, { getState, dispatch }: Redux) => {
    try {
        const response = await CareerPathService.updateCareer(data, id);
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const slice = createSlice({
    name: 'careerPath',
    initialState: {
        status: "idle",
        aiRecommendCareerPath: [],
        aiCareerPathTask: [],
        total: 0,
        career: {}
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
    },
    extraReducers: builder => {
        builder.addCase(getAllCareerPathAiRecommendationAction.fulfilled, (state, action) => {
            state.aiRecommendCareerPath = action?.payload?.data || [];
        });
        builder.addCase(getAllChangeCareerPathAiRecommendationAction.fulfilled, (state, action) => {
            state.aiRecommendCareerPath = action?.payload?.data || [];
        });
        builder.addCase(getAllCareerPathLevelsAction.fulfilled, (state, action) => {
            state.career = action?.payload || {};
        });

        builder.addCase(getAllCareerPathAiTaskAction.fulfilled, (state, action) => {
            state.aiCareerPathTask = action?.payload?.data || [];
        });

    }

})

export default slice.reducer