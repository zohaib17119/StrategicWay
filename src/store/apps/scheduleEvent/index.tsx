/* eslint-disable @typescript-eslint/no-explicit-any */

// ** Redux Imports
import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import Service from "../../../Services/scheduleEvent.service";

interface InitialState {
  eventInfo: any;
  firebaseEventInfo: any;
  meetingEventToken: null;
  status: "pending" | "error" | "success" | "idle";
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

// Create Instant Meeting

export const createInstantMeetingForUsers = createAsyncThunk(
  "createInstantMeetingForUsers",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.createInstantMeeting(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
      return response?.data;
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Create Schedule Meeting Event

export const createScheduleMeetingEventForUsers = createAsyncThunk(
  "createScheduleMeetingEventForUsers",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.createScheduleMeetingEvent(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
      return response?.data;
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

export const joinMeetingViaUser = createAsyncThunk(
  "joinMeetingViaUser",
  async (params: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.joinMeetingViaUser(params);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(slice.actions.handleEventInfo(response?.data?.data?.result));
      dispatch(slice.actions.handleMeetingEventToken(response?.data?.data?.roomToken));
      return response?.data;
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

export const joinMeetingViaGuest = createAsyncThunk(
  "joinMeetingViaGuest",
  async (params: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.joinMeetingViaGuest(params);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(slice.actions.handleEventInfo(response?.data?.data?.result));
      dispatch(slice.actions.handleMeetingEventToken(response?.data?.data?.roomToken));
      return response?.data;
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

export const endMeetingAsHost = createAsyncThunk(
  "endMeetingAsHost",
  async (params: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.endMeeting(params);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(slice.actions.handleEventInfo(null));
      dispatch(slice.actions.handleMeetingEventToken(null));
      return response?.data;
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);

export const endMeetingViaGuest = createAsyncThunk(
  "endMeetingViaGuest",
  async (params: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleEventInfo(null));
    dispatch(slice.actions.handleMeetingEventToken(null));
    dispatch(slice.actions.handleFirebaseEventInfo(null));
  }
);

export const scheduleInfoFirebase = createAsyncThunk(
  "scheduleInfoFirebase",
  async (scheduleInfo: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleFirebaseEventInfo(scheduleInfo));
  }
);
export const slice = createSlice({
  name: "recruitment",
  initialState: {
    eventInfo: null,
    firebaseEventInfo: null,
    meetingEventToken: null,
    status: "idle",
  } as InitialState,
  reducers: {
    handleEventInfo: (state, action) => {
      return { ...state, eventInfo: action.payload };
    },
    handleFirebaseEventInfo: (state, action) => {
      return { ...state, firebaseEventInfo: action.payload };
    },
    handleMeetingEventToken: (state, action) => {
      return { ...state, meetingEventToken: action.payload };
    },
    handleStatus: (state, action) => {
      return { ...state, status: action.payload };
    },
  },
});

export const { handleStatus } = slice.actions;

export default slice.reducer;
