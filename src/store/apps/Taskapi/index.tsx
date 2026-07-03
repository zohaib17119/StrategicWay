import { Dispatch } from "redux";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import TaskServices from "../../../Services/task.service";
import { toast } from "react-toastify";
import { Pagination } from "src/types/api";
import { fetchAllAdminAction, fetchAllUserAction } from "../recommendations";

interface GlobalState {
  TaskAll: [];
  task: {};
  total: number;
  notCompletedCount: number;
  status: "pending" | "error" | "success" | "idle";
  isFetched: boolean;
  refetchTaskPage: boolean;
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

export const CreateAdminTaskByRecommendation = createAsyncThunk(
  "CreateAdminTaskByRecommendation",
  async (
    data: { [key: string]: number | string | any[] },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await TaskServices.CreateAdminTaskByRecommendation(data);
      toast.success(response.data.message);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(TaskAllFetchAction({ page: 1, limit: 20 }));
      dispatch(fetchAllAdminAction({ page: 1, limit: 20 }));
      dispatch(handleIsFetched()) //refetch tasks on sidebar
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);
export const CreateUserTaskByRecommendation = createAsyncThunk(
  "CreateTaskByRecommendation",
  async (
    data: { [key: string]: number | string | any[] },
    { getState, dispatch }: Redux
  ) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await TaskServices.CreateUserTaskByRecommendation(data);
      toast.success(response.data.message);
      dispatch(slice.actions.handleStatus("success"));
      dispatch(TaskAllFetchActionUser({ page: 1, limit: 20 }));
      dispatch(fetchAllUserAction({ page: 1, limit: 20 }));
      dispatch(handleIsFetched()) //refetch tasks on sidebar
      return response.data;
    } catch (error: any) {
      toast.error(error.response.data.message || "Something went wrong!");
      dispatch(slice.actions.handleStatus("error"));
      return error.response.data;
    }
  }
);

export const TaskAllFetchAction = createAsyncThunk(
  "TaskAll",
  async (pagination: Pagination, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await TaskServices.getAllTask(pagination);
      dispatch(slice.actions.handleAllTask(response.data.data));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);

export const FetchTaskById = createAsyncThunk(
  "TaskbyId",
  async (id: string, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await TaskServices.getbyId(id);
      dispatch(slice.actions.handleSingleTask(response.data.data));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);

export const TaskAllFetchActionUser = createAsyncThunk(
  "user_tasks",
  async (pagination: Pagination, { dispatch }: { dispatch: Dispatch }) => {
    dispatch(slice.actions.handleStatus("pending"));
    try {
      const response = await TaskServices.getAllTaskUser(pagination);
      dispatch(slice.actions.handleAllTask(response.data.data));
      dispatch(slice.actions.handleStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleStatus("error"));
    }
  }
);

export const FetchNotCompletedTasksCount = createAsyncThunk(
  "task/not-completed-count",
  async (_: void, { dispatch }: { dispatch: Dispatch }) => {
    try {
      const response = await TaskServices.getNotCompletedCount();
      const count = response?.data?.data?.count;
      dispatch(slice.actions.handleNotCompletedCount(typeof count === "number" ? count : 0));
      return response.data;
    } catch (error: any) {
      // Keep the last known count; don't fail the whole tasks status.
      return error?.response?.data;
    }
  }
);

export const slice = createSlice({
  name: "task",
  initialState: {
    TaskAll: [],
    task: {},
    total: 0,
    notCompletedCount: 0,
    isFetched: false,
    refetchTaskPage : false,
  } as GlobalState,
  reducers: {
    handleStatus: (state, action) => {
      state.status = action.payload;
    },
    handleIsFetched: (state) => {
      return { ...state, isFetched: !state.isFetched };
    },
    handleAllTask: (state, action) => {
      return {
        ...state,
        TaskAll: action.payload.result,
        total: action.payload.count,
      };
    },
    handleSingleTask: (state, action) => {
      return {
        ...state,
        task: action.payload,
      };
    },
    handleCreatedTask: (state, action) => {
      return { ...state, task: action.payload.data };
    },
    handleEmptyTask: (state, action) => {
      return { ...state, task: {} };
    },
    handleRefetchTaskPage: (state, action) => {
      return { ...state, refetchTaskPage: action?.payload };
    },
    handleNotCompletedCount: (state, action) => {
      return { ...state, notCompletedCount: action.payload };
    },
  },
});

export default slice.reducer;

export const { handleEmptyTask, handleIsFetched, handleRefetchTaskPage, handleNotCompletedCount } = slice.actions;
