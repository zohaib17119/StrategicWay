import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import SalesStatisticsService from '../../../Services/salesStatistics.service';

interface SalesStatisticsState {
  productSalesStatistics: productSalesStatistics;
  salesCallStatistics: SalesCallStatistics;
  uniqueVisitors: number;
  uniqueContact: number;
  pageViews: number;
  status: 'pending' | 'error' | 'success' | 'idle';
}

interface productSalesStatistics {
  totalCalls: number;
  webBound: number;
  avgTalkTime: number;
  callActions: number;
}
interface SalesCallStatistics {
  outCome: number;
  uniqueContacts: number;
  uniqueVisitors: number;
  pageViews: number;
  avgTalkTime: number;
  webBound: number;
  callActions: number;
}

const initialState: SalesStatisticsState = {
  productSalesStatistics: {
    webBound: 0,
    totalCalls: 0,
    callActions: 0,
    avgTalkTime: 0,
  },
  salesCallStatistics: {
    outCome: 0,
    uniqueContacts: 0,
    uniqueVisitors: 0,
    pageViews: 0,
    avgTalkTime: 0,
    webBound: 0, 
    callActions: 0, 
  },
  uniqueVisitors: 0,
  uniqueContact: 0,
  pageViews: 0,
  status: 'idle',
};

export const fetchProductSalesStatistics = createAsyncThunk(
  'salesStatistics/fetchProductSalesStatistics',
  async (data: { fromDate: number, toDate: number }, { rejectWithValue }) => {
    try {
      const response = await SalesStatisticsService.getSalesProductStatistics(data);
      return response.data.data;

    } catch (error: any) {
      toast.error(error.response.data.message || 'Something went wrong!');
      return rejectWithValue(error.response.data);
    }
  }
);
export const fetchCallSalesStatistics = createAsyncThunk(
  'salesStatistics/fetchCallSalesStatistics',
  async (data: { fromDate: number, toDate: number }, { rejectWithValue }) => {
    try {
      const response = await SalesStatisticsService.getSalesCallStatistics(data);
      return response.data.data;

    } catch (error: any) {
      toast.error(error.response.data.message || 'Something went wrong!');
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchUniqueVisitorsContacts = createAsyncThunk(
  'salesStatistics/fetchUniqueVisitorsContacts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await SalesStatisticsService.getUniqueVisitorsContacts();
      return response.data.data[0];
    } catch (error: any) {
      toast.error(error.response.data.message || 'Something went wrong!');
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchPageViews = createAsyncThunk(
  'salesStatistics/fetchPageViews',
  async (_, { rejectWithValue }) => {
    try {
      const response = await SalesStatisticsService.getPageViews();
      return response.data.data;
    } catch (error: any) {
      toast.error(error.response.data.message || 'Something went wrong!');
      return rejectWithValue(error.response.data);
    }
  }
);

const salesStatisticsSlice = createSlice({
  name: 'salesStatistics',
  initialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProductSalesStatistics.pending, (state) => {
      state.status = 'pending';
    });
    builder.addCase(fetchCallSalesStatistics.pending, (state) => {
      state.status = 'pending';
    });
    builder.addCase(fetchProductSalesStatistics.fulfilled, (state, action) => {
      state.productSalesStatistics = { ...action.payload[0] };
      state.status = 'success';
    });
    builder.addCase(fetchCallSalesStatistics.fulfilled, (state, action) => {
      state.salesCallStatistics = { ...action.payload[0] };
      state.status = 'success';
    });
    builder.addCase(fetchUniqueVisitorsContacts.fulfilled, (state, action) => {
      state.uniqueContact = action.payload.uniqueContacts;
      state.uniqueVisitors = action.payload.uniqueVisitors;
      state.status = 'success';
    });
    builder.addCase(fetchPageViews.fulfilled, (state, action) => {
      state.pageViews = action.payload;
      state.status = 'success';
    });
    builder.addCase(fetchProductSalesStatistics.rejected, (state) => {
      state.status = 'error';
    });
    builder.addCase(fetchCallSalesStatistics.rejected, (state) => {
      state.status = 'error';
    });
  },
});

export const { handleStatus } = salesStatisticsSlice.actions;
export default salesStatisticsSlice.reducer;