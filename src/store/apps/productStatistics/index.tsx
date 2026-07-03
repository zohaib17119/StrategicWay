import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import ProductStatisticsService from '../../../Services/productStatistics.service';

interface LineChartData {
  count: number;
  month: string;
  sku: string;
  name: string;
}

interface PieChartData {
  count: number;
  sku: string;
  name: string;
}

interface ProductStatisticsData {
  lineChart: LineChartData[];
  pieChart: PieChartData[];
}

interface ProductStatisticsState {
  data: ProductStatisticsData;
  status: 'pending' | 'error' | 'success' | 'idle';
}

const initialState: ProductStatisticsState = {
  data: {
    lineChart: [],
    pieChart: []
  },
  status: 'idle',
};

export const fetchProductStatistics = createAsyncThunk(
  'productStatistics/fetchProductStatistics',
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await ProductStatisticsService.getProductStatistics(data);
      return response.data.data[0];
    } catch (error: any) {
      toast.error(error.response.data.message || 'Something went wrong!');
      return rejectWithValue(error.response.data);
    }
  }
);

const productStatisticsSlice = createSlice({
  name: 'productStatistics',
  initialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProductStatistics.pending, (state) => {
      state.status = 'pending';
    });
    builder.addCase(fetchProductStatistics.fulfilled, (state, action) => {
      state.data = action.payload;
      state.status = 'success';
    });
    builder.addCase(fetchProductStatistics.rejected, (state) => {
      state.status = 'error';
    });
  },
});

export const { handleStatus } = productStatisticsSlice.actions;
export default productStatisticsSlice.reducer;
