// ** Redux Imports
import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import communityService from "src/Services/community.service";
import { IPostAPI, IPost } from "src/types/post";
import { IResourceGroupAPI } from "src/types/resourceGroup";
import { ICommunityProfile } from "src/types/community";
import { toast } from "react-toastify";

// ** Types Imports

interface InitialState {
  posts: IPostAPI[];
  community: IPostAPI;
  communities: IPostAPI[];
  resourceGroups: IResourceGroupAPI[];
  total: number;
  params: {};
  profile: ICommunityProfile;
  peerProfiles: any;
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

// ** Fetch Client
export const fetchAction = createAsyncThunk(
  "community/fetch",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await communityService.getById(id);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Fetch Clients
export const fetchAllAction = createAsyncThunk(
  "community/fetchAll",
  async (userId: string) => {
    const response = await communityService.getPostsByUserId(userId);
    return response.data;
  }
);

// ** Add Client
export const addAction = createAsyncThunk(
  "post/add",
  async (data: IPost, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await communityService.add(data);
      toast.success("Post Added successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Add Client
export const updateAction = createAsyncThunk(
  "community/update",
  async (
    { id, data }: { id: string; data: IPost },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await communityService.update(id, data);
      toast.success("Assignment updated succesfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** Delete Client
export const deleteAction = createAsyncThunk(
  "community/delete",
  async (id: string, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await communityService.delete(id);
      toast.success("Assignment deleted succesfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);
export const fetchUserByIdAction = createAsyncThunk(
  "/community/profile",
  async (userId: string, { getState, dispatch }: Redux) => {
    try {
      dispatch(slice.actions.handleProfile({}));
      const response = await communityService.getProfileById(userId);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(slice.actions.handleProfile(response.data.data));
      return response.data.data;
    } catch (error) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);
export const followUserProfileAction = createAsyncThunk(
  "/community/profile/follow",
  async (userId: string, { getState, dispatch }: Redux) => {
    try {
      dispatch(
        slice.actions.handleProfile({
          ...getState().community.profile,
          isFollowed: !getState().community.profile.isFollowed,
        })
      );
      communityService.followUser(userId);
      toast.success("user followed");
    } catch (error) {}
  }
);

/// RESOURCE GROUP ACTIONS

// ** Add Resource Group
export const ResourceGroupAddAction = createAsyncThunk(
  "resource-group/add",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await communityService.addResourceGroup(data);
      toast.success("Post Added successfully!");
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

// ** RESOURCE GROUP
export const fetchAllResourceGroupAction = createAsyncThunk(
  "resource-group/fetchAll",
  async () => {
    const response = await communityService.getAllResourceGroup();
    return response.data;
  }
);

// Event Peer Action

export const fetchAllPeersProfileAction = createAsyncThunk(
  "events/peers/fetchAll",
  async (userIds: string[], { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await communityService.getProfiles(userIds);
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);
export const fetchAllPeersProfileGuestAction = createAsyncThunk(
  "events/peers/guest/fetchAll",
  async (userIds: string[], { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await communityService.getProfilesForGuest(userIds);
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
  name: "community",
  initialState: {
    posts: [],
    community: {},
    communities: [],
    resourceGroups: [],
    total: 0,
    params: {},
    profile: {},
    peerProfiles: [],
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
    handleProfile: (state, action) => {
      return { ...state, profile: action.payload };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.posts = data.posts || [];
      state.total = data.posts.length || 0;
    });
    builder.addCase(fetchAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.community = data.community;
    });

    builder.addCase(fetchAllResourceGroupAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.resourceGroups = data || [];
      state.total = data.length || 0;
    });

    builder.addCase(fetchAllPeersProfileAction.fulfilled, (state, action) => {
      const { data } = action.payload;
      state.peerProfiles = data || [];
      state.total = data.length || 0;
    });
  },
});

export default slice.reducer;
