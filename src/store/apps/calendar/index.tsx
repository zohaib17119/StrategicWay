/* eslint-disable @typescript-eslint/no-explicit-any */

// ** Redux Imports
import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Service from "../../../Services/calendar.service";

interface InitialState {
  calendarSchedules: [];
  status: "pending" | "error" | "success" | "idle";
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}
// Get All Schedule Interviews
export const userAllCalenderSchedule = createAsyncThunk(
  "getUserAllCalenderSchedule",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getCalendarSchedule(
      params?.startDate,
      params?.endDate
    );
    dispatch(slice.actions.handleCalendarSchedule(response?.data?.data));
  }
);
export const slice = createSlice({
  name: "calendar",
  initialState: {
    calendarSchedules: [],
    status: "idle",
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      return { ...state, status: action.payload };
    },
    handleCalendarSchedule: (state, action) => {
      return {
        ...state,
        calendarSchedules: action?.payload,
      };
    },
  },
});

export const { handleStatus } = slice.actions;

export default slice.reducer;
