import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';
import { fetchAllAdminAction, fetchAllUserAction } from "../recommendations"
import Service from '../../../Services/BCSanswers.service'
import { fetchCategories, fetchUserCategories } from '../categories';

interface GlobalState {
    position_goals: [];
    brand_audits: [];
    posses_cards: []
    status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

export const postBCSanswer = createAsyncThunk(
    'bcsanswer_post',
    async ({ answerBody }: any, { dispatch, getState }: Redux) => {
        try {
            const response = await Service.postBCSanswers(answerBody);
            if (getState().auth.permission['tasksAdmin']) {
                dispatch(fetchAllAdminAction({ page: 1, limit: 20 }))
                dispatch(fetchCategories())
            } else {
                dispatch(fetchAllUserAction({ page: 1, limit: 20 }))
                dispatch(fetchUserCategories())
            }
            toast.success("Answer Submitted Successfully")

            return response.data

        } catch (error) {
            toast.error(error.response.data.message)
        }
    }
)

export const updateBCSanswer = createAsyncThunk(
    'bcsanswer_put',
    async ({ answerBody }: any, { dispatch, getState }: Redux) => {
        try {
            const response = await Service.putBCSanswers(answerBody);
            if (getState().auth.permission['tasksAdmin']) {
                dispatch(fetchAllAdminAction({ page: 1, limit: 20 }))
                dispatch(fetchCategories())
            } else {
                dispatch(fetchAllUserAction({ page: 1, limit: 20 }))
                dispatch(fetchUserCategories())
            }

            return response.data

        } catch (error) {
            toast.error(error.response.data.message)
        }
    }
)

export const CareerPathUpdate = createAsyncThunk(
    'careerpatupdate',
    async (body: any, { dispatch, getState }: Redux) => {
        try {
            const response = await Service.updateCareer(body);
            if (getState().auth.permission['tasksAdmin']) {
                dispatch(fetchAllAdminAction({ page: 1, limit: 20 }))
                dispatch(fetchCategories())
            } else {
                dispatch(fetchAllUserAction({ page: 1, limit: 20 }))
                dispatch(fetchUserCategories())
            }
            return response.data
        } catch (error) {
            toast.error(error.response.data.message)
        }
    }
)


export const slice = createSlice({
    name: 'global',
    initialState: {
        position_goals: [],
        brand_audits: [],
        posses_cards: []
    } as GlobalState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        }
    },
})

export default slice.reducer
