// ** Redux Imports
import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ProfileServices from "src/Services/profile.service";

// ** Types Imports
import { IExample } from "../../../types/example";
import { IUserAPI } from "src/types/auth";
import {
  IPatchHashUserPasswordForm,
  IUpdateBulkUsers,
  IUpdateProfilePic,
} from "src/types/profile";

interface InitialState {
  profile: IUserAPI;
  profileByHash: IUserAPI;
  status: "pending" | "error" | "success" | "idle";
}

interface DataParams {
  q: string;
  role: string;
  status: string;
  currentPlan: string;
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

// ** Fetch Profile
export const fetchOneAction = createAsyncThunk(
  "user/user-profile/fetchOne",
  async (userId: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.get(userId);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(slice.actions.handleProfile(response.data.data));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Add Profile
export const addProfileAction = createAsyncThunk(
  "profile/add",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.add(data);
      if (response) {
        toast.success(response.data.message || "Success");
      }
      dispatch(slice.actions.handleProfile(response.data.data.user));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Add Profile By Admin
export const addProfileBYAdminAction = createAsyncThunk(
  "user/user-profile/addByAdmin",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.addByAdmin(data);
      if (response) {
        toast.success(response.data.message || "Success");
      }
      dispatch(slice.actions.handleProfile(response.data.data.user));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Update Profile
export const profileAction = createAsyncThunk(
  "setting/profile",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.update(data);
      if (response) {
        toast.success(response.data.message || "Success");
      }
      dispatch(slice.actions.handleProfile(response.data.data.user));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Update Profile New API
export const updateProfileAction = createAsyncThunk(
  "user/user-profile/update",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.updateProfile(data);
      if (response) {
        toast.success(response.data.message || "Success");
      }
      dispatch(slice.actions.handleProfile(response.data.data));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Update user by admin
export const updateUserByAdminAction = createAsyncThunk(
  "user/user-profile/updateByAdmin",
  async (
    { id, data }: { id: string; data: any },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.updateUserByAdmin(id, data);
      if (response) {
        toast.success(response.data.message || "Success");
      }
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Fetch Business BY Hash
export const fetchBusinessByHash = createAsyncThunk(
  "business/fetchOne",
  async (hash: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.getBusinessByHash(hash);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Fetch Profile By Hash
export const fetchProfileByHashAction = createAsyncThunk(
  "user/profile/hash",
  async (hash: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.getUserByHash(hash);
      dispatch(slice.actions.handleProfile(response.data.data));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Set Password for User Profile fetch by hash
export const setPasswordAction = createAsyncThunk(
  "user/profile/password",
  async (
    { id, body }: { id: string; body: IPatchHashUserPasswordForm },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.setHashUserPassword(id, body);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** delete users by admin
export const deleteUsersByAdminAction = createAsyncThunk(
  "user/user-profile/delete",
  async (usersIds: string[], { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.deleteUsers({ usersIds });
      if (response) {
        toast.success(response.data.message || "Success");
      }
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Update Profile Pic
export const updateProfilePicAction = createAsyncThunk(
  "user/user-profile/changeProfile",
  async (data: IUpdateProfilePic, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.updateProfilePic(data);
      if (response) {
        toast.success(response.data.message || "Success");
      }
      dispatch(slice.actions.handleProfile(response.data.data));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

export const backupUsersByAdminAction = createAsyncThunk(
  "user/user-profile/backupUsers",
  async (usersIds: string[], { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.backupUsers(usersIds);
      if (response) {
        toast.success(response.data.message || "Success");
      }
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);


// ** send account setup invitation email to users
export const sendEmailInvitationtoUsersAction = createAsyncThunk(
  "user/user-profile/send-invites",
  async (usersIds: string[], { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.sendEmailInvitationtoUsers(usersIds);
      if (response) {
        toast.success(response.data.message || "Success");
      }
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);


// ** send account setup invitation email to users
export const editUsersInBulkAction = createAsyncThunk(
  "user/user-profile/editUsersInBulk",
  async (data: IUpdateBulkUsers, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await ProfileServices.editUsersInBulk(data);
      if (response) {
        toast.success(response.data.message || "Success");
      }
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// @ts-ignore
export const slice = createSlice({
  name: "profile",
  initialState: {
    profile: {},
    profileByHash: {},
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      return { ...state, status: action.payload };
    },
    handleProfile: (state, action) => {
      return { ...state, profile: action.payload };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchBusinessByHash.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.profileByHash = data;
    });
  },
});

export default slice.reducer;
