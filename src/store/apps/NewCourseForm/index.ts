

// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import NewCourseFormServices from '../../../Services/NewCourseForm.service'

interface GlobalState {
    learningCourses: [];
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


//     // ** Fetch Brand Culture Strategy Brand Audit
export const brandAuditFetchAction = createAsyncThunk(
    'NewCourseForm_get',
    async (dispatch: Dispatch) => {
        const response = await NewCourseFormServices.getAll();
        dispatch(slice.actions.handleLearning(response.data.data.entities))
    }
)




// @ts-ignore
export const slice = createSlice({
    name: 'learningModule',
    initialState: {
        learningCourses: [],
    } as GlobalState,
    reducers: {
        handleStatus: (state, action) => {
            state.status = action.payload;
        },
        handleLearning: (state, action) => {
            return {...state , learningCourses: action.payload}
        }
    }
})

export default slice.reducer
