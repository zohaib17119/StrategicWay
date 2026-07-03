import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import KpisGraphDataService from '../../../Services/kpisGraphData.service';

interface KpiData {
  day: string;
  count: number;
}

interface KpisGraphData {
  uniqueContacts: KpiData[];
  uniqueVisitors: KpiData[];
  totalCalls: KpiData[];
  webBound: KpiData[];
  avgTalkTime: KpiData[];
  callActions: KpiData[];
  pageViewFromDudaAnalytics: KpiData[]
  uniqueVisitorsFromDudaAnalytics: KpiData[]
}

interface KpisGraphDataState {
  data: KpisGraphData;
  status: 'pending' | 'error' | 'success' | 'idle';
}

const initialState: KpisGraphDataState = {
  data: {
    uniqueContacts: [],
    uniqueVisitors: [],
    totalCalls: [],
    webBound: [],
    avgTalkTime: [],
    callActions: [],
    pageViewFromDudaAnalytics: [],
    uniqueVisitorsFromDudaAnalytics: []
  },
  status: 'idle',
};

function sortDataByDay(data:any) {
  // @ts-ignore
  const sortByDay:any = (a:any, b:any):any => new Date(a.day) - new Date(b.day);
  for (const key in data) {
      if (data.hasOwnProperty(key)) {
          data[key].sort(sortByDay);
      }
  }
  return data;
}

export const fetchKpisGraphData = createAsyncThunk(
  'kpisGraphData/fetchKpisGraphData',
  async ({ fromDate, toDate }: { fromDate: number, toDate: number }, { rejectWithValue }) => {
    try {
      const response = await KpisGraphDataService.getKpisGraphData(fromDate, toDate);
      let sortedData = sortDataByDay(response.data.data[0])
      return sortedData;
    } catch (error: any) {
      toast.error(error.response.data.message || 'Something went wrong!');
      return rejectWithValue(error.response.data);
    }
  }
);

const kpisGraphDataSlice = createSlice({
  name: 'kpisGraphData',
  initialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchKpisGraphData.pending, (state) => {
      state.status = 'pending';
    });
    builder.addCase(fetchKpisGraphData.fulfilled, (state, action) => {
      state.data = action.payload;
      state.status = 'success';
    });
    builder.addCase(fetchKpisGraphData.rejected, (state) => {
      state.status = 'error';
    });
  },
});

export const { handleStatus } = kpisGraphDataSlice.actions;
export default kpisGraphDataSlice.reducer;
