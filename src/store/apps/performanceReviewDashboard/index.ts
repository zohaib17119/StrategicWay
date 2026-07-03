import { Dispatch } from "redux";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

import GoalServices, { UserGoalStatsParams } from "../../../Services/goal.service";
import TaskServices, { TaskStatsParams } from "../../../Services/task.service";

type Status = "pending" | "error" | "success" | "idle";

export interface StatsBucket {
  percentage: number;
  status: string;
  count: number;
  totalCount: number;
}

export interface GraphPoint {
  title?: string;
  percentage?: number;
  taskCount?: number;
  createdAt?: string;
  // Task stats API fields
  date?: string;
  dateISO?: string;
  count?: number;
  goalId?: string;
  type?: string;
  status?: string;
}

export interface GoalOrTaskStatsResponse {
  stats?: StatsBucket[];
  graphStats?: GraphPoint[];
}

interface PerformanceReviewDashboardState {
  goals: GoalOrTaskStatsResponse;
  tasks: GoalOrTaskStatsResponse;
  goalsStatus: Status;
  tasksStatus: Status;
}

interface Redux {
  getState: any;
  dispatch: Dispatch<any>;
}

export const fetchGoalsStatsByUserId = createAsyncThunk(
  "performanceReviewDashboard/goalsStats",
  async (params: UserGoalStatsParams, { dispatch }: Redux) => {
    dispatch(slice.actions.handleGoalsStatus("pending"));
    try {
      const response = await GoalServices.getUserGoalStatsByUserId(params);
      dispatch(slice.actions.handleGoalsStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleGoalsStatus("error"));
      toast.error(error?.response?.data?.message || "Something went wrong!");
      return error?.response?.data;
    }
  }
);

export const fetchTaskStatsByUserId = createAsyncThunk(
  "performanceReviewDashboard/taskStats",
  async (params: TaskStatsParams, { dispatch }: Redux) => {
    dispatch(slice.actions.handleTasksStatus("pending"));
    try {
      const response = await TaskServices.getTaskStats(params);
      dispatch(slice.actions.handleTasksStatus("success"));
      return response.data;
    } catch (error: any) {
      dispatch(slice.actions.handleTasksStatus("error"));
      toast.error(error?.response?.data?.message || "Something went wrong!");
      return error?.response?.data;
    }
  }
);

export const slice = createSlice({
  name: "performanceReviewDashboard",
  initialState: {
    goals: {},
    tasks: {},
    goalsStatus: "idle",
    tasksStatus: "idle",
  } as PerformanceReviewDashboardState,
  reducers: {
    handleGoalsStatus: (state, action) => {
      state.goalsStatus = action.payload;
    },
    handleTasksStatus: (state, action) => {
      state.tasksStatus = action.payload;
    },
    clearGoals: (state) => {
      state.goals = {};
      state.goalsStatus = "idle";
    },
    clearTasks: (state) => {
      state.tasks = {};
      state.tasksStatus = "idle";
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchGoalsStatsByUserId.fulfilled, (state, action) => {
      const payloadData = action.payload?.data;
      state.goals = payloadData || {};
    });

    builder.addCase(fetchTaskStatsByUserId.fulfilled, (state, action) => {
      const payloadData = action.payload?.data;
      state.tasks = payloadData || {};
    });
  },
});

export const { clearGoals, clearTasks } = slice.actions;

export default slice.reducer;
