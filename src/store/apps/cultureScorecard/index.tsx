import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import cultureScorecardService from "../../../Services/cultureScorecardKpis.service";
interface InitialState {
  cultureScorecardKpis: any;
  cultureScorecardKpiDetail: any;
  allCultureScorecardKpis: any;
  status: "pending" | "error" | "success" | "idle";
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

// get all scorecard kpis
export const fetchAllScorecardKpis = createAsyncThunk(
  "getAllScorecardKpis",
  async (params: any, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await cultureScorecardService.getAllScorecardKpis(params.fromDate, params.toDate);
      dispatch(slice.actions.handleAllCultureScorecardKpis(response?.data?.data));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);

const defaultCulureScorecardKpi = [
  {
      kpiName: "overallsatisfaction",
      score: 0
  },
  {
      kpiName: "understandingneeds",
      score: 0
  },
  {
      kpiName: "repeatuselikelihood",
      score: 0
  },
  {
      kpiName: "communicationskills",
      score: 0
  }
]

function sortKPIArray(data: any) {
  const order = ["overallsatisfaction", "understandingneeds", "repeatuselikelihood", "communicationskills"];
  data.sort((a: any, b: any) => {
      return order.indexOf(a.kpiName) - order.indexOf(b.kpiName);
  });
  return data;
}

export const slice = createSlice({
  name: "cultureScorecard",
  initialState: {
    cultureScorecardKpis: null,
    cultureScorecardKpiDetail: null,
    allCultureScorecardKpis: [...defaultCulureScorecardKpi],
    status: "idle",
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      return { ...state, status: action.payload };
    },
    handleAllCultureScorecardKpis: (state, action) => {
      if(Object.keys(action.payload).length > 0){
        let filteredValue = action.payload.map((item:any) => {
          if(!item.score){
            item.score = 0 
          }
          return item
        })
        const sortedArray = sortKPIArray(filteredValue);
        return { ...state, allCultureScorecardKpis: [...sortedArray]};
      }
      return { ...state, allCultureScorecardKpis:  [...defaultCulureScorecardKpi] };
    },
    handlecultureScorecardKpiDetail: (state, action) => {
      return { ...state, cultureScorecardKpi: action.payload };
    },
  },
});

export const { handleStatus } = slice.actions;

export default slice.reducer;