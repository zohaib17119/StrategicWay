import { cfyAPI } from "./cfyAPI";
import { ServerlessSharedUser, ServerlessUser } from "../httpServerless.service";

// Brand Progress Interface
export interface IBrandProgress {
    businessId: string;
    steps: {
        companyProfile: boolean;
        invitedUsers: boolean;
        firstPerformanceGoal: boolean;
        onboardingCompleted: boolean;
    };
    totals: {
        completedSteps: number;
        totalSteps: number;
        progressPercentage: number;
        weightedProgressPercent: number;
    };
    weights: {
        companyProfile: number;
        invitedUsers: number;
        firstPerformanceGoal: number;
        onboardingCompleted: number;
    };
    counts: {
        users: number;
        performanceGoals: number;
    };
    stepProgress: {
        companyProfile: number;
        invitedUsers: number;
        firstPerformanceGoal: number;
        onboardingCompleted: number;
    };
    status: string;
}

export interface IBrandProgressResponse {
    statusCode: string;
    message: string;
    data: IBrandProgress;
}

export const businessAPI = cfyAPI.injectEndpoints({
    endpoints: (builder) => ({
        getBrandProgress: builder.query<IBrandProgressResponse, void>({
            async queryFn(_arg, _api, _extraOptions, baseQuery) {
                try {
                    const response = await ServerlessSharedUser.get(`/v1/user/business/brand-progress`);
                    return { data: response.data };
                } catch (error: any) {
                    return {
                        error: {
                            status: error.response?.status,
                            data: error.response?.data ?? error.message,
                            message: error.response?.data?.message ?? error.message,
                            code: error.code,
                        },
                    };
                }
            },
            providesTags: ["Business"],
        }),
    }),
});

export const { useGetBrandProgressQuery, useLazyGetBrandProgressQuery } = businessAPI;