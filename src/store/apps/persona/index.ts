// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';

// ** Types Imports
import PersonaService from 'src/Services/persona.service';
import { IPersona } from 'src/types/persona';

interface InitialState {
    persona: IPersona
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

// ** Add Persona
export const addPersonaAction = createAsyncThunk('persona/add', async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await PersonaService.add(data);
        dispatch(slice.actions.handleStatus('success'))
        toast.success(response.data.message)
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})
export const updatePersonaAction = createAsyncThunk('persona/add', async ({ data, personaId }: { data: any, personaId: any }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await PersonaService.update(data, personaId);
        dispatch(slice.actions.handleStatus('success'))
        toast.success(response.data.message)
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})
export const deletePersonaAction = createAsyncThunk('persona/delete', async ({ deletePersonaId, questionId }: { deletePersonaId: any, questionId: any }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await PersonaService.delete(deletePersonaId, questionId);
        dispatch(slice.actions.handleStatus('success'))
        toast.success(response.data.message)
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})
export const getPersonaDetailAction = createAsyncThunk('persona/getById', async (id: string, { getState, dispatch }: Redux) => {
    try {
        const response = await PersonaService.getById(id);
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        return error.response.data;
    }
})



// @ts-ignore 
export const slice = createSlice({
    name: 'persona',
    initialState: {
        status: "idle",
        persona: {}
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
    },
    extraReducers: builder => {
        builder.addCase(getPersonaDetailAction.fulfilled, (state, action) => {
            const { data } = action.payload
            return { ...state, persona: data }
        })

    }

})

export default slice.reducer