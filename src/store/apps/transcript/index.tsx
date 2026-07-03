// ** Redux Imports
import { Dispatch } from 'redux';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

import TranscriptService from '../../../Services/transcript.service';

// ** Types Imports
import {ITranscript} from 'src/types/transcript';

interface InitialState {
  transcript: ITranscript | null;
  status: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

// ** Fetch Transcript Action
export const fetchTranscriptAction = createAsyncThunk(
  'transcript/fetch',
  async (id: string) => {
    const response = await TranscriptService.getById(id);
    return response.data;
  }
);

// ** Add Transcript Action
export const addTranscriptAction = createAsyncThunk(
  'transcript/add',
  async (data: any, { dispatch }: Redux) => {
    try {
      const response = await TranscriptService.add(data);
      toast.success('Transcript added successfully');
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      throw error;
    }
  }
);

// ** Update Transcript Action
export const updateTranscriptAction = createAsyncThunk(
  'transcript/update',
  async ({ id, data }: { id: string, data: any }, { dispatch }: Redux) => {
    try {
      const response = await TranscriptService.update(id, data);
      toast.success('Transcript updated successfully');
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      throw error;
    }
  }
);

export const slice = createSlice({
  name: 'transcript',
  initialState: {
    transcript: null,
    status: 'idle'
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchTranscriptAction.pending, (state) => {
      state.status = 'pending';
    });
    builder.addCase(fetchTranscriptAction.fulfilled, (state, action) => {
      state.transcript = action?.payload?.data;
      state.status = 'success';
    });
    builder.addCase(fetchTranscriptAction.rejected, (state) => {
      state.status = 'error';
      toast.error('Error fetching transcript');
    });
  }
});

export default slice.reducer;
