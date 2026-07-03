import { Pagination } from "../types/api";
import requests from "./http.service";
import { AxiosResponse } from "axios";
import { ServerlessSharedGoals, ServerlessUser } from "./httpServerless.service";

export interface TaskStatsParams {
  startDate: string;
  endDate: string;
  userId: string;
}

const TaskServices = {
  CreateAdminTaskByRecommendation(body: any): Promise<AxiosResponse> {
    return ServerlessSharedGoals.post(`v1/admin/task/recommendation`, body);
  },
  CreateUserTaskByRecommendation(body: any): Promise<AxiosResponse> {
    return ServerlessSharedGoals.post(`v1/user/task/recommendation`, body);
  },
  getAllTask({ page = 1, limit = 10, query = '' }: Pagination): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get(`v1/task?page=${page}&limit=${limit}&${query}`);
  },
  getAllTaskUser({ page = 1, limit = 10, query = '' }: Pagination): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get(`v1/task/user?page=${page}&limit=${limit}&${query}`);
  },
  getbyId(id: string,): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get(`v1/task/${id}`);
  },
  getTaskStats(params: TaskStatsParams): Promise<AxiosResponse> {
    const { startDate, endDate, userId } = params;
    return ServerlessSharedGoals.get(
      `v1/task/stats?startDate=${startDate}&endDate=${endDate}&userId=${userId}`
    );
  },
  getNotCompletedCount(): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get(`v1/task/not-completed-count`);
  },
  getTasksByPresentationId(presentationId: string): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get(`v1/task/by-presentation/${presentationId}`);
  },
};

export default TaskServices;
