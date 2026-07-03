

// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import Service from 'src/Services/transaction.service'

// ** Types Imports
import { IExample } from '../../../types/example'

interface InitialState {
    rewards: {
        points: number | null;
        pointsToSend: number | null;
        pointsToReedem: number | null;
        amount: number | null;
    },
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
    'transaction/fetch',
    async (id: string) => {
        return { id }
    }
)

// ** Fetch Clients
export const fetchAllAction = createAsyncThunk(
    'transaction/fetchAll',
    async (data, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await Service.getPoints();
            dispatch(slice.actions.handleStatus('success'))

            return response.data
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            console.log(error)
        }
    }
)

// @ts-ignore
export const slice = createSlice({
    name: 'transaction',
    initialState: {
        rewards: {
            points: 0,
            pointsToSend: 0,
            pointsToReedem: 0,
            amount: 0
        },
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
    },
    extraReducers: builder => {
        builder.addCase(fetchAllAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.rewards = data
        })
    }
})

export default slice.reducer
