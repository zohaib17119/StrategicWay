/* eslint-disable @typescript-eslint/no-explicit-any */

// ** Redux Imports
import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Service from "../../../Services/salesAssistantCallScheduling.service";
import { toast } from "react-toastify";

interface InitialState {
  salesCallScheduleDetail: any;
  scheduleCallToken: "";
  status: "pending" | "error" | "success" | "idle";
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}
// Get Schedule Interview Detail
export const scheduleCallDetailsAction = createAsyncThunk(
  "schedule_call_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getScheduleCallDetail(params);
    console.log("response", response);
    dispatch(slice.actions.handleScheduleCallDetail(response.data.data));
  }
);

export const updateScheduledCallAction = createAsyncThunk(
  "updateScheduledCallAction",
  async (payload: any, { getState, dispatch }: Redux) => {
    if (payload?.showLoader) dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.updateScheduledCall(payload?.data);
      if (payload?.showLoader) dispatch(slice.actions.handleStatus("success"));
      if (payload?.showToast) toast.success(response.data.message);
    } catch (error) {
      if (payload?.showLoader) dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
export const deleteScheduleCallAction = createAsyncThunk(
  "deleteScheduleCallAction",
  async (id: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.deleteScheduledInterview(id);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Join Schedule Call Detail
export const joinScheduleCallAction = createAsyncThunk(
  "join_schedule_call_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.joinScheduleInterviewMeeting(params);
    dispatch(slice.actions.handleScheduleCallToken(response.data.data));
  }
);
// Leave Schedule Call Detail
export const leaveScheduleCallAction = createAsyncThunk(
  "leave_schedule_call_action",
  async (params: any, { dispatch, getState }: Redux) => {
    dispatch(slice.actions.handleScheduleCallToken(params));
  }
);
// Save Schedule Call Detail
export const saveCallDetailAction = createAsyncThunk(
  "save_schedule_call_action",
  async (params: any, { dispatch, getState }: Redux) => {
    dispatch(slice.actions.handleScheduleCallDetail(params));
  }
);
// Join Schedule Call Detail As Guest
export const joinScheduleCallAsGuestAction = createAsyncThunk(
  "join_schedule_call_as_guest_action",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.joinScheduleInterviewAsGuestMeeting(params);
    dispatch(slice.actions.handleScheduleCallToken(response.data.data));
  }
);
export const slice = createSlice({
  name: "salesAssistantCallSchedule",
  initialState: {
    salesCallScheduleDetail: {},
    scheduleCallToken: "",
    status: "idle",
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      return { ...state, status: action.payload };
    },
    handleScheduleCallDetail: (state, action) => {
      return { ...state, salesCallScheduleDetail: action.payload };
    },
    handleScheduleCallToken: (state, action) => {
      return { ...state, scheduleCallToken: action.payload };
    },
  },
});

export const { handleStatus } = slice.actions;

export default slice.reducer;
