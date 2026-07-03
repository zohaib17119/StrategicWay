/* eslint-disable @typescript-eslint/no-explicit-any */

// ** Redux Imports
import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import Service from "../../../Services/campaign.service";
import { Pagination } from "src/types/api";

interface InitialState {
  campaignGraphStats: any;
  campaignTransactionPointsInfo: any;
  campaignInfo: any;
  campaigns: any;
  campaignDetail: any;
  campaignGoals: any;
  status: "pending" | "error" | "success" | "idle";
  campaignStatus: "pending" | "error" | "success" | "idle";
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

// Get All User Transaction Points
export const getAllGraphInfo = createAsyncThunk(
  "getAllGraphInfo",
  async (params: any, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getGraphInfo(params);
      dispatch(slice.actions.handleGraphStats(response?.data?.data));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);
// Get All User Transaction Points
export const getUserAllTransactionPoints = createAsyncThunk(
  "getUserAllTransactionPoints",
  async (params: any, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getTransactionPoints();
      dispatch(slice.actions.handleTransactionPoints(response?.data?.data));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);
// User Transaction Points
export const campaignTransactionPoints = createAsyncThunk(
  "campaignTransactionPoints",
  async (params: any, { dispatch }: { dispatch: Dispatch }) => {
    try {
      const response = await Service.deductionFromTransactionPoints(params);
      return response.data;
    } catch (error: any) {
    }
  }
);
// Get All Campaigns
export const getUserAllCampaigns = createAsyncThunk(
  "getUserAllCampaigns",
  async (pagination: Pagination, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getAllCampaigns(pagination);
      dispatch(slice.actions.handleAllCampaigns(response?.data?.data));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);
// Get All Workspace Campaigns
export const getAllWorkspaceCampaigns = createAsyncThunk(
  "getAllWorkspaceCampaigns",
  async (workspaceId: string, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getAllWorkspaceCampaigns({workspaceId});
      dispatch(slice.actions.handleAllCampaigns(response?.data?.data));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);
// Get Campaigns By Status
export const getUserCampaignsByStatus = createAsyncThunk(
  "getUserCampaignsByStatus",
  async (infoStatus: any, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.getCampaignsByStatus(
        infoStatus?.status,
        infoStatus?.pagination
      );
      dispatch(slice.actions.handleAllCampaigns(response?.data?.data));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);
// Get Campaign Detail
export const getUserCampaignDetail = createAsyncThunk(
  "getUserCampaignDetail",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getCampaignDetail(params?.id);
    if (Array.isArray(response?.data?.data)) {
      dispatch(slice.actions.handleCampaignDetail(response?.data?.data[0]));
    } else {
      dispatch(slice.actions.handleCampaignDetail(response?.data?.data));
    }
  }
);
// Get Campaign Goals
export const getUserCampaignGoals = createAsyncThunk(
  "getUserCampaignGoals",
  async (params: any, { dispatch, getState }: Redux) => {
    const response = await Service.getCampaignGoals();
    dispatch(slice.actions.handleCampaignGoals(response?.data?.data));
  }
);
// Post A Campaign
export const postACampaignAction = createAsyncThunk(
  "postACampaign",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.postCampaign(data);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Update A Campaign
export const updateACampaignAction = createAsyncThunk(
  "updateACampaign",
  async (payload: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.updateCampaign(payload?.data, payload?.id);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Change Campaign Status
export const changeCampaignStatusAction = createAsyncThunk(
  "postAJob",
  async (params: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleCampaignChangeStatus("pending"));
    try {
      const response = await Service.changeCampaignStatus(params);
      dispatch(slice.actions.handleCampaignChangeStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleCampaignChangeStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// Delete Campaign
export const deleteUserCampaign = createAsyncThunk(
  "deleteUserCampaign",
  async (params: any, { dispatch, getState }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await Service.deleteCampaign(params?.id);
      dispatch(slice.actions.handleStatus("success"));
      toast.success(response.data.message);
    } catch (error) {
      dispatch(slice.actions.handleStatus("error"));
      toast.error(error.response.data.message || "Something went wrong!");
      return error.response.data;
    }
  }
);
// temporary save info for create campaign
export const saveCampaignScreenData = createAsyncThunk(
  "saveCampaignScreenData",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleSaveCampaignScreenData(data));
  }
);
export const slice = createSlice({
  name: "campaign",
  initialState: {
    campaignGraphStats: null,
    campaignTransactionPointsInfo: null,
    campaignInfo: null,
    campaigns: null,
    campaignDetail: {},
    campaignGoals: null,
    status: "idle",
    campaignStatus: "idle",
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      return { ...state, status: action.payload };
    },
    handleCampaignChangeStatus: (state, action) => {
      return { ...state, campaignStatus: action.payload };
    },
    handleGraphStats: (state, action) => {
      return { ...state, campaignGraphStats: action.payload };
    },
    handleTransactionPoints: (state, action) => {
      return { ...state, campaignTransactionPointsInfo: action.payload };
    },
    handleAllCampaigns: (state, action) => {
      return { ...state, campaigns: action.payload };
    },
    handleCampaignDetail: (state, action) => {
      return { ...state, campaignDetail: action.payload };
    },
    handleCampaignGoals: (state, action) => {
      return { ...state, campaignGoals: action.payload };
    },
    handleSaveCampaignScreenData: (state, action) => {
      return { ...state, campaignInfo: action.payload };
    },
  },
});

export const { handleStatus, handleCampaignChangeStatus } = slice.actions;

export default slice.reducer;
