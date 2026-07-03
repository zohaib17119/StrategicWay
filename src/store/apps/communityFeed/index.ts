import "react-toastify/dist/ReactToastify.css";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { postInterface } from "src/types/postTypes";
// ** Redux Imports
import { Dispatch } from "redux";
import { toast } from "react-toastify";
import communityService from "src/Services/community.service";

interface InitialState {
  posts: postInterface[];
  status: "pending" | "idle" | "error";
  total: number
  paging: {
    next: string;
  }
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}


export const getNewsFeed = createAsyncThunk(
  "communityFeed/newsFeed",
  async (data, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response: any = await communityService.newsFeed()
      dispatch(slice.actions.handlePosts(response?.data.data.posts))
      dispatch(slice.actions.handleTotal(response?.data.data.total))
      dispatch(slice.actions.handleStatus("idle"));
      return response.data;
    } catch (err) {
      toast.error("Failed to fetch posts!");
      dispatch(slice.actions.handleStatus("error"));
      return err.response.data;
    }
  }
)

export const resourceGroupFeed = createAsyncThunk(
  "communityFeed/resourceGroup",
  async (data: any, { getState, dispatch }: Redux) => {
    try {
      const response: any = await communityService.getResourceFeed(data?.id)
      dispatch(slice.actions.handlePosts(response?.data.data.posts))
      dispatch(slice.actions.handleTotal(response?.data.data.total))
      dispatch(slice.actions.handleStatus("idle"));
      return response.data;
    } catch (err) {
      toast.error("Failed to fetch posts!");
      dispatch(slice.actions.handleStatus("error"));
      return err.response.data;
    }
  }
)

export const getUserProfileFeed = createAsyncThunk(
  "communityFeed/userFeed",
  async (data: any, { getState, dispatch }: Redux) => {
    try {
      const response: any = await communityService.getPostsByUserId(data?.id)
      dispatch(slice.actions.handlePosts(response?.data.data.posts))
      dispatch(slice.actions.handleTotal(response?.data.data.total))
      dispatch(slice.actions.handleStatus("idle"));
      return response.data;
    } catch (err) {
      toast.error("Failed to fetch posts!");
      dispatch(slice.actions.handleStatus("error"));
      return err.response.data;
    }
  }
)

export const addAction = createAsyncThunk(
  "post/add",
  async (data: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await communityService.add(data);
      const responseForFeed: any = await communityService.newsFeed()
      dispatch(slice.actions.handlePosts(responseForFeed?.data.data.posts))
      dispatch(slice.actions.handleTotal(responseForFeed?.data.data.total))
      dispatch(slice.actions.handleStatus("idle"));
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

export const slice = createSlice({
  name: "communityFeed",
  initialState: {
    posts: [],
    total: 0
  } as InitialState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
    handlePosts: (state, action) => {
      state.posts = action.payload;
    },
    handleTotal: (state, action) => {
      state.total = action.payload;
    },
  }
})

export default slice.reducer;