import { ITask } from "src/types/task";
import { cfyAPI } from "./cfyAPI";

export type Task = ITask
export type AdminTaskQuery = {
    page?: number | string;
    limit?: number | string;
    searchText?: string;
    qaStatus?: string;
    progress?: string;
    goal?: string;
    type?: string;
    qaStatus?: string;
    userId?: any;
};
type AdminTaskPage = {
    tasks: [];
    page: number;
    hasMore: boolean;
    total?: number;
};

export type UserTaskQuery = {
    page?: number | string;
    limit?: number | string;
    progress?: string;
    goal?: string;
    qaStatus?: string;
};
type UserTaskPage = {
    tasks: [];
    page: number;
    hasMore: boolean;
    total?: number;
};
export type TaskResponse = {
    result: Task[];
    count: number;
};
export type TaskItem = [];

const clean = <T extends Record<string, any>>(obj: T): T =>
    Object.fromEntries(
        Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== "")
    ) as T;

const stableKey = (endpointName: string, entries: Array<[string, string | number | undefined]>) => {
    const sorted = entries
        .filter(([, v]) => v !== undefined && v !== null && v !== "")
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
        .map(([k, v]) => `${k}=${String(v)}`)
        .join("&");
    return `${endpointName}|${sorted}`;
};
export const TaskService = cfyAPI.injectEndpoints({
    endpoints: (builder) => ({

      

        getAdminTasksInfinite: builder.query<AdminTaskPage, AdminTaskQuery>({
            serializeQueryArgs: ({ endpointName, queryArgs }) => {
                const qa = queryArgs ?? ({} as AdminTaskQuery);
                return stableKey(endpointName, [
                    ["progress", qa.progress],
                    ["goal", qa.goal],
                    ["type", qa.type],
                    ["userId", qa.userId],
                    ["searchText", qa.searchText],
                    ["qaStatus", qa.qaStatus],
                    ["limit", qa.limit ?? 20],
                    ["page", qa.page ?? 1],
                ]);
            },

            merge: (currentCache, newData) => {
                if (!currentCache?.tasks?.length || newData.page === 1) {
                    currentCache.tasks = [...newData.tasks];
                } else {
                    currentCache.tasks = [...newData.tasks];
                }
                currentCache.page = newData.page;
                currentCache.hasMore = newData.hasMore;
                currentCache.total = newData.total;
            },

            // Force refetch when filters change
            forceRefetch: ({ currentArg, previousArg }) => {
                if (!previousArg) return true;
                if (JSON.stringify(currentArg) !== JSON.stringify(previousArg)) {

                    if (
                        (
                            JSON.stringify(currentArg?.progress) !== JSON.stringify(previousArg?.progress) ||
                            JSON.stringify(currentArg?.goal) !== JSON.stringify(previousArg?.goal) ||
                            JSON.stringify(currentArg?.type) !== JSON.stringify(previousArg?.type) ||
                            JSON.stringify(currentArg?.qaStatus) !== JSON.stringify(previousArg?.qaStatus) ||
                            JSON.stringify(currentArg?.userId) !== JSON.stringify(previousArg?.userId) ||
                            JSON.stringify(currentArg?.searchText) !== JSON.stringify(previousArg?.searchText) ||
                            JSON.stringify(currentArg?.limit) !== JSON.stringify(previousArg?.limit))
                        || currentArg?.page > previousArg?.page) return true
                }
            },

            // The actual query
            async queryFn(arg, _api, _extra, baseQuery) {
                const qa = arg ?? ({} as AdminTaskQuery);

                const pageNum = Number(qa.page ?? 1);
                const limitNum = Number(qa.limit ?? 20);
                const page = String(pageNum);
                const limit = String(limitNum);

                const params = clean({
                    page,
                    limit,
                    progress: qa.progress,
                    goal: qa.goal,
                    type: qa.type,
                    qaStatus: qa.qaStatus,
                    userId: qa.userId,
                    searchText: qa.searchText,
                });

                const res: any = await (baseQuery as any)({
                    url: "/task",
                    method: "GET",
                    params,
                });

                if (res?.error) return { error: res.error as any };

                const payload = res?.data ?? res;
                const records: any =

                    payload?.data?.result ?? payload?.result ?? payload?.records ?? [];

                const total = payload?.data?.count ?? payload?.count ?? 0;
                const hasMore = records.length >= limitNum;

                const pageData: AdminTaskPage = {
                    tasks: records,
                    page: pageNum,
                    hasMore,
                    total,
                };

                return { data: pageData };
            },

            providesTags: ["Tasks"],
            keepUnusedDataFor: 300,
        }),

        getUserTasksInfinite: builder.query<UserTaskPage, UserTaskQuery>({
            serializeQueryArgs: ({ endpointName, queryArgs }) => {
                const qa = queryArgs ?? ({} as UserTaskQuery);
                return stableKey(endpointName, [
                    ["progress", qa.progress],
                    ["goal", qa.goal],
                    ["qaStatus", qa.qaStatus],
                    ["page", qa.page ?? 1],
                    ["limit", qa.limit ?? 20],
                ]);
            },

            merge: (currentCache, newData) => {
                if (!currentCache?.tasks?.length || newData.page === 1) {
                    currentCache.tasks = [...newData.tasks];
                } else {
                    currentCache.tasks = [...newData.tasks];
                }
                currentCache.page = newData.page;
                currentCache.hasMore = newData.hasMore;
                currentCache.total = newData.total;
            },

            // Force refetch when filters change
            forceRefetch: ({ currentArg, previousArg }) => {
                if (!previousArg) return true;
                if (JSON.stringify(currentArg) !== JSON.stringify(previousArg)) {
                    if (
                        (
                            JSON.stringify(currentArg?.progress) !== JSON.stringify(previousArg?.progress) ||
                            JSON.stringify(currentArg?.goal) !== JSON.stringify(previousArg?.goal) ||
                            JSON.stringify(currentArg?.limit) !== JSON.stringify(previousArg?.limit)) ||
                            JSON.stringify(currentArg?.qaStatus) !== JSON.stringify(previousArg?.qaStatus) ||
                            currentArg?.page > previousArg?.page) return true
                }
            },

            // The actual query
            async queryFn(arg, _api, _extra, baseQuery) {
                const qa = arg ?? ({} as AdminTaskQuery);

                const pageNum = Number(qa.page ?? 1);
                const limitNum = Number(qa.limit ?? 20);
                const page = String(pageNum);
                const limit = String(limitNum);

                const params = clean({
                    page,
                    limit,
                    progress: qa.progress,
                    goal: qa.goal,
                    qaStatus: qa.qaStatus,
                });

                const res: any = await (baseQuery as any)({
                    url: "/task/user",
                    method: "GET",
                    params,
                });

                if (res?.error) return { error: res.error as any };

                const payload = res?.data ?? res;
                const records: any =

                    payload?.data?.result ?? payload?.result ?? payload?.records ?? [];

                const total = payload?.data?.count ?? payload?.count ?? 0;
                const hasMore = records.length >= limitNum;

                const pageData: AdminTaskPage = {
                    tasks: records,
                    page: pageNum,
                    hasMore,
                    total,
                };

                return { data: pageData };
            },

            providesTags: ["Tasks"],
            keepUnusedDataFor: 300,
        }),




    }),
});

export const {
    useGetAdminTasksInfiniteQuery,
    useGetUserTasksInfiniteQuery,
} = TaskService;









































