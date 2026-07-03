import { AxiosResponse } from 'axios'
import { DateFilter } from '../types/api'
import { newRobiServer } from './httpRobi.service';
import { ServerlessSharedGoals } from './httpServerless.service';

export interface UserGoalStatsParams {
    startDate: string;
    endDate: string;
    userId: string;
}

const GoalServices = {
    getDepartment(): Promise<AxiosResponse> {
        return ServerlessSharedGoals.get('v1/department');
    },
    getAllGoal({ page, limit, query = '' }: { page: number, limit: number, query?: string }): Promise<AxiosResponse> {
        return ServerlessSharedGoals.get(`v1/performance-goal?page=${page}&limit=${limit}&query=${query}`)
    },
    getAllForDropdownGoal(): Promise<AxiosResponse> {
        return ServerlessSharedGoals.get(`v1/performance-goal/dropdown`)
    },
    getGoalStats(date: DateFilter): Promise<AxiosResponse> {
        return ServerlessSharedGoals.get(`v1/performance-goal/stats?startDate=${date.startDate}&endDate=${date.endDate}`)
    },
    getUserGoalStats(date: DateFilter): Promise<AxiosResponse> {
        return ServerlessSharedGoals.get(`v1/performance-goal/stats/user?startDate=${date.startDate}&endDate=${date.endDate}`)
    },

    getUserGoalStatsByUserId(params: UserGoalStatsParams): Promise<AxiosResponse> {
        const { startDate, endDate, userId } = params;
        return ServerlessSharedGoals.get(
            `v1/performance-goal/stats/user?startDate=${startDate}&endDate=${endDate}&userId=${userId}`
        )
    },
    getById(Goalid: string): Promise<AxiosResponse> {
        return ServerlessSharedGoals.get(`v1/recommendation/find/goal?goal=${Goalid}`);
    },
    goalWithTask(elemId: string, { page, limit }: { page: number, limit: number }): Promise<AxiosResponse> {
        return ServerlessSharedGoals.get(`v1/performance-goal/${elemId}?page=${page}&limit=${limit}`);
    },

    presentationGoalWithTask(body: any): Promise<AxiosResponse> {
        return ServerlessSharedGoals.post(`v1/performance-goal/presentation-goal`, body);
    },

    createGoal(body: any): Promise<AxiosResponse> {
        return ServerlessSharedGoals.post(`v1/performance-goal`, body);
    },
    editGoal(id: string, body: any): Promise<AxiosResponse> {
        return ServerlessSharedGoals.put(`v1/performance-goal/${id}`, body);
    },
    createTask(body: any): Promise<AxiosResponse> {
        return ServerlessSharedGoals.post(`v1/task`, body);
    },
    deleteTask(id: string): Promise<AxiosResponse> {
        return ServerlessSharedGoals.delete(`v1/task/${id}`);
    },
    deleteGoal(body: any): Promise<AxiosResponse> {
        return ServerlessSharedGoals.delete(`v1/performance-goal`, { data: body });
    },
    editTask(id: string, UpdateData: any): Promise<AxiosResponse> {
        return ServerlessSharedGoals.put(`v1/task/${id}`, UpdateData);
    },

    // USER SERVICES 
    editTaskUser(id: string, UpdateData: any): Promise<AxiosResponse> {
        return ServerlessSharedGoals.put(`v1/task/user/${id}`, UpdateData);
    },
    getAllGoalUser({
        page,
        limit,
        query = '',
        type = "",
        startDate,
        endDate,
        userId,
    }: {
        page: number,
        limit: number,
        query?: string,
        type?: string,
        startDate?: string,
        endDate?: string,
        userId?: string,
    }): Promise<AxiosResponse> {
        const start = startDate ? `&startDate=${encodeURIComponent(startDate)}` : "";
        const end = endDate ? `&endDate=${encodeURIComponent(endDate)}` : "";
        const user = userId ? `&userId=${encodeURIComponent(userId)}` : "";
        return ServerlessSharedGoals.get(`v1/performance-goal/user?page=${page}&limit=${limit}&query=${query}&type=${type}${start}${end}${user}`);
    },
    GetbusinessandperformancegoalsSuggestions(body: any): Promise<AxiosResponse> {
        return newRobiServer.post(`/triggers/businessandperformancegoals`, body);
    },
};

export default GoalServices;
