// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'

// ** Employee Service Imports

import BusinessAnswersServices from 'src/Services/business-answers.service'

// interface BusinessAnswers{
// ** Types Imports
import { Redux } from 'src/store'

interface InitialState {
  businessAnswers: '',
  status: 'pending' | 'error' | 'success' | 'idle'
}


export const fetchOneAction = createAsyncThunk('businessAnswers/fetchOne', async (id: string, { dispatch }: Redux) => {
  dispatch(Slice.actions.handleStatus('pending'))
  try {
    const response = await BusinessAnswersServices.getById(id)
    dispatch(Slice.actions.handleStatus('success'))
    return response.data
  } catch (error: any) {
    toast.error(error.response.data.message || 'Something went wrong!')
    dispatch(Slice.actions.handleStatus('error'))
    return error.response.data
  }
})

export const postAction = createAsyncThunk(
  'businessAnswers/post',
  async ({ data }: { data: '' }, { getState, dispatch }: Redux) => {
    dispatch(Slice.actions.handleStatus('pending'))
    try {
      const response = await BusinessAnswersServices.postAnswers(data)
      toast.success(response.data.message)
      dispatch(Slice.actions.handleStatus('success'))
      return response.data
    } catch (error: any) {
      toast.error(error.response.data.message || 'Something went wrong!')
      dispatch(Slice.actions.handleStatus('error'))
      return error.response.data
    }
  }
)

export const updateAction = createAsyncThunk(
  'businessAnswers/update',
  async ({ id, data }: { id: string, data: '' }, { getState, dispatch }: Redux) => {
    dispatch(Slice.actions.handleStatus('pending'))
    try {
      const response = await BusinessAnswersServices.updateAnswers(id, data)

      toast.success(response.data.message)
      dispatch(Slice.actions.handleStatus('success'))
      dispatch(fetchOneAction(id))
      return response.data
    } catch (error: any) {
      toast.error(error.response.data.message || 'Something went wrong!')
      dispatch(Slice.actions.handleStatus('error'))
      return error.response.data
    }
  }
)



// @ts-ignore

export const Slice = createSlice({
  name: 'businessAnswers',
  initialState: {
    businessAnswers: '',
    status: 'pending'
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchOneAction.fulfilled, (state, action) => {
      const { data } = action.payload
      state.businessAnswers = data || ''
    })
  }
})

export default Slice.reducer
