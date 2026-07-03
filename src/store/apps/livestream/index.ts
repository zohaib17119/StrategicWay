/* eslint-disable @typescript-eslint/no-explicit-any */

// ** Redux Imports
import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

import Service from "src/Services/livestrem.service";

// ** Types Imports
import {
  IWorkspace,
  IWorkspaceFile,
  IWorkspaceFileUpload,
  IPoll,
  IBrandAssets,
  IWorkspaceAgenda,
  AnnotationComment,
} from "src/types/workspace";
import { fetchOneAction } from "../profile";

interface InitialState {
  liveStreamTitle: string,
  liveStreamDescription: string,
  selectedVideoDevice: string,
  selectedAudioDevice: string,
  liveStreamRoomToken: string,
  liveStreamRoomId: string,
  liveStreamStartDate: '',
  liveStreamRole: string,
  liveStreamStatus: string,
  toggleVideoSharing: boolean,
  toggleScreenSharing: boolean,
  status: "pending" | "error" | "success" | "idle";
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}



// // ** Fetch workspaces
export const fetchAllAction = createAsyncThunk(
  "livestream/fetchAll",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getAll();
      dispatch(slice.actions.handleStatus("success"));
      return response.data.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Add workspace
export const addAction = createAsyncThunk(
  "livestream/add",
  async (
    data: { [key: string]: number | string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.add(data);
      toast.success("live stream Created Successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Join workspace (Get Auth Token)
export const joinRoomGetToken = createAsyncThunk(
  "livestream/join",
  async (
    data: { roomId: string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.join(data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Cannot Join Room!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);
export const endRoomGetToken = createAsyncThunk(
  "livestream/end",
  async (
    data: { hmsroomId: string, status: string },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.end(data);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Cannot Join Room!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);





export const slice = createSlice({
  name: "workspace",
  initialState: {
    liveStreamTitle: '',
    liveStreamDescription: '',
    selectedVideoDevice: '',
    selectedAudioDevice: '',
    liveStreamRoomToken: '',
    liveStreamRoomId: '',
    liveStreamStartDate: '',
    liveStreamRole: '',
    liveStreamStatus: '',
    toggleVideoSharing: false,
    toggleScreenSharing: false,
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllAction.fulfilled, (state, action) => {
      const { result, count } = action.payload;
    });

    // Join Workspace Get Auth Token
    builder.addCase(joinRoomGetToken.fulfilled, (state, action) => {
      const { data } = action.payload;
      localStorage.setItem("liveStreamData", JSON.stringify({
        token: data.token,
        roomId: data.roomId,
        role: data.role,
        userId: data.userId
      }))
      state.liveStreamStartDate = data.startDate
      state.liveStreamStatus = data.joiningStatus
      state.liveStreamRoomToken = data.token
      state.liveStreamRoomId = data.roomId
      state.liveStreamRole = data.role
    });
  },
});

export default slice.reducer;
