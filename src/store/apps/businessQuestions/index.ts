/* eslint-disable @typescript-eslint/no-explicit-any */
// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'

// ** Employee Service Imports

import BusinessQuestionsServices from 'src/Services/business-questions.service'
// interface BusinessQuestions{
// ** Types Imports
import { Redux } from 'src/store'

interface InitialState {
  businessQuestions: '',
  status: 'pending' | 'error' | 'success' | 'idle'
}


export const fetchOneAction = createAsyncThunk('businessQuestions/fetchOne', async (id: string | string[],{dispatch}:Redux) => {
  try {
      dispatch(Slice.actions.handleStatus('pending'))
      const response = await BusinessQuestionsServices.getById(id)
      dispatch(Slice.actions.handleStatus('success'))
      return response.data
    } catch (error: any) {
      toast.error(error.response.data.message || 'Something went wrong!')
      dispatch(Slice.actions.handleStatus('error'))
      return error.response.data
    }
})



export const Slice = createSlice({
  name: 'businessQuestions',
  initialState: {
    businessQuestions: '',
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
      state.businessQuestions = data || ''
    })
  }
})

export default Slice.reducer
