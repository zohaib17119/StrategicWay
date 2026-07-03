// src/Services/RTK/cfyAPI.ts
import { createApi, type BaseQueryFn } from "@reduxjs/toolkit/query/react";
import type { AxiosError, AxiosRequestConfig } from "axios";
import instance from "src/Services/http.service";

type AxiosArgs = {
  url: string;
  method?: AxiosRequestConfig["method"];
  data?: AxiosRequestConfig["data"];
  params?: AxiosRequestConfig["params"];
  headers?: AxiosRequestConfig["headers"];
  timeout?: number;
  withCredentials?: boolean;
};

export type BaseQueryError = {
  status?: number;
  data?: unknown;
  message?: string;
  code?: string;
};

export const axiosBaseQuery =
  ({ baseUrl = "" }: { baseUrl?: string } = {}): BaseQueryFn<AxiosArgs, unknown, BaseQueryError> =>
    async ({ url, method = "GET", data, params, headers, timeout, withCredentials }, { signal }) => {
      try {
        const response = await instance.request({
          url: baseUrl + url,
          method,
          data,
          params,
          headers,
          timeout,
          withCredentials,
          signal, // ✅ pass RTK Query signal; interceptor merges with global
        });
        return { data: response.data };
      } catch (raw) {
        const err = raw as AxiosError;
        return {
          error: {
            status: err.response?.status,
            data: err.response?.data ?? err.message,
            message: (err.response?.data as any)?.message ?? err.message,
            code: err.code,
          },
        };
      }
    };

export const cfyAPI = createApi({
  reducerPath: "cfyAPI",
  baseQuery: axiosBaseQuery({ baseUrl: import.meta.env.VITE_APP_BASE_URL }),
  tagTypes: ["Sequence", "Recommendations", "Tasks", "Analytics", "Presentations", "Business"] as const,
  endpoints: () => ({}),
});

// Categories use Culture Check serverless URL
export const cfyCategoriesAPI = createApi({
  reducerPath: "cfyCategoriesAPI",
  baseQuery: axiosBaseQuery({
    baseUrl: (import.meta.env.VITE_SERVERLESS_SHARED_CULTURE_CHECK_URL as string) || "",
  }),
  tagTypes: ["Categories"] as const,
  endpoints: () => ({}),
});

// Recommendations use Culture Check serverless URL
export const cfyRecommendationsAPI = createApi({
  reducerPath: "cfyRecommendationsAPI",
  baseQuery: axiosBaseQuery({
    baseUrl: (import.meta.env.VITE_SERVERLESS_SHARED_GOALS_URL as string) || "",
  }),
  tagTypes: ["Recommendations"] as const,
  endpoints: () => ({}),
});

// Sequence uses serverless URL
export const cfySequenceAPI = createApi({
  reducerPath: "cfySequenceAPI",
  baseQuery: axiosBaseQuery({
    baseUrl: (import.meta.env.VITE_SERVERLESS_SHARED_SEQUENCE_URL as string) || "",
  }),
  tagTypes: ["Sequence"] as const,
  endpoints: () => ({}),
});

// Learning (lesson progress, analytics dashboard) uses serverless shared learning URL
export const cfyLearningAPI = createApi({
  reducerPath: "cfyLearningAPI",
  baseQuery: axiosBaseQuery({
    baseUrl: (import.meta.env.VITE_SERVERLESS_SHARED_LEARNING_URL as string) || "",
  }),
  tagTypes: ["Analytics"] as const,
  endpoints: () => ({}),
});