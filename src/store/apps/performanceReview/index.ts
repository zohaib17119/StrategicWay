import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

import PerformanceReviewServices, {
    CreatePerformanceReviewBody,
} from "../../../Services/performancereview.service";

type Status = "pending" | "error" | "success" | "idle";

interface InitialState {
    performanceReviews: any[];
    userDashboardPending: any[];
    adminDashboardCompletedSelfAssessments: any[];
    status: Status;
    lastCreated?: any;
    lastUpdated?: any;
    pastPerformanceReviews: any[];
    pastPerformanceReviewsStatus: Status;
    performanceReviewById: any | null;
    performanceReviewByIdStatus: Status;
}

export const createPerformanceReviewAction = createAsyncThunk(
    "performanceReview/create",
    async (payload: CreatePerformanceReviewBody, { dispatch, rejectWithValue }) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await PerformanceReviewServices.create(payload);
            dispatch(slice.actions.handleStatus("success"));
            return response.data;
        } catch (error: any) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.data?.message ||
                error?.message ||
                "Something went wrong!";
            toast.error(message);
            dispatch(slice.actions.handleStatus("error"));
            return rejectWithValue(error?.response?.data || error);
        }
    }
);

export const fetchUserDashboardPendingPerformanceReviewsAction = createAsyncThunk(
    "performanceReview/userDashboardPending",
    async ( _ : void,
        { dispatch, rejectWithValue }
    ) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await PerformanceReviewServices.getUserDashboardPending();
            dispatch(slice.actions.handleStatus("success"));
            return response.data;
        } catch (error: any) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.data?.message ||
                error?.message ||
                "Something went wrong!";
            toast.error(message);
            dispatch(slice.actions.handleStatus("error"));
            return rejectWithValue(error?.response?.data || error);
        }
    }
);

export const fetchAdminDashboardCompletedSelfAssessmentsAction = createAsyncThunk(
    "performanceReview/adminDashboardCompletedSelfAssessments",
    async (_: void, { dispatch, rejectWithValue }) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response =
                await PerformanceReviewServices.getAdminDashboardCompletedSelfAssessments();
            dispatch(slice.actions.handleStatus("success"));
            return response.data;
        } catch (error: any) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.data?.message ||
                error?.message ||
                "Something went wrong!";
            toast.error(message);
            dispatch(slice.actions.handleStatus("error"));
            return rejectWithValue(error?.response?.data || error);
        }
    }
);

export const fetchPerformanceReviewsByUserIdAction = createAsyncThunk(
    "performanceReview/byUserId",
    async (
        payload: { userId: string; status?: string },
        { dispatch, rejectWithValue }
    ) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await PerformanceReviewServices.getByUserId(
                payload.userId,
                payload.status || "ACTIVE"
            );
            dispatch(slice.actions.handleStatus("success"));
            return response.data;
        } catch (error: any) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.data?.message ||
                error?.message ||
                "Something went wrong!";
            toast.error(message);
            dispatch(slice.actions.handleStatus("error"));
            return rejectWithValue(error?.response?.data || error);
        }
    }
);

export const fetchPastPerformanceReviewsByUserIdAction = createAsyncThunk(
    "performanceReview/pastByUserId",
    async (
        payload: { userId: string },
        { dispatch, rejectWithValue }
    ) => {
        dispatch(slice.actions.handlePastPerformanceReviewsStatus("pending"));
        try {
            const response = await PerformanceReviewServices.getPastPerformanceReviewsByUserId(payload.userId);
            dispatch(slice.actions.handlePastPerformanceReviewsStatus("success"));
            return response.data;
        } catch (error: any) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.data?.message ||
                error?.message ||
                "Something went wrong!";
            toast.error(message);
            dispatch(slice.actions.handlePastPerformanceReviewsStatus("error"));
            return rejectWithValue(error?.response?.data || error);
        }
    }
);

export const fetchPerformanceReviewByIdAction = createAsyncThunk(
    "performanceReview/byId",
    async (
        payload: { performanceReviewId: string },
        { dispatch, rejectWithValue }
    ) => {
        dispatch(slice.actions.handlePerformanceReviewByIdStatus("pending"));
        try {
            const response = await PerformanceReviewServices.getById(payload.performanceReviewId);
            dispatch(slice.actions.handlePerformanceReviewByIdStatus("success"));
            return response.data;
        } catch (error: any) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.data?.message ||
                error?.message ||
                "Something went wrong!";
            toast.error(message);
            dispatch(slice.actions.handlePerformanceReviewByIdStatus("error"));
            return rejectWithValue(error?.response?.data || error);
        }
    }
);

export const updatePerformanceReviewAction = createAsyncThunk(
    "performanceReview/update",
    async (
        payload: { performanceReviewId: string; body: any },
        { dispatch, rejectWithValue }
    ) => {
        dispatch(slice.actions.handleStatus("pending"));
        try {
            const response = await PerformanceReviewServices.update(
                payload.performanceReviewId,
                payload.body
            );
            dispatch(slice.actions.handleStatus("success"));
            return response.data;
        } catch (error: any) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.data?.message ||
                error?.message ||
                "Something went wrong!";
            toast.error(message);
            dispatch(slice.actions.handleStatus("error"));
            return rejectWithValue(error?.response?.data || error);
        }
    }
);

export const slice = createSlice({
    name: "performanceReview",
    initialState: {
        performanceReviews: [],
        userDashboardPending: [],
        adminDashboardCompletedSelfAssessments: [],
        status: "idle",
        lastCreated: undefined,
        lastUpdated: undefined,
        pastPerformanceReviews: [],
        pastPerformanceReviewsStatus: "idle",
        performanceReviewById: null,
        performanceReviewByIdStatus: "idle",
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload };
        },
        handlePastPerformanceReviewsStatus: (state, action) => {
            return { ...state, pastPerformanceReviewsStatus: action.payload };
        },
        handlePerformanceReviewByIdStatus: (state, action) => {
            if (action.payload === "pending") {
                return { ...state, performanceReviewByIdStatus: action.payload, performanceReviewById: null };
            }
            return { ...state, performanceReviewByIdStatus: action.payload };
        },
    },
    extraReducers: (builder) => {
        builder.addCase(createPerformanceReviewAction.fulfilled, (state, action) => {
            const payload: any = action.payload;
            state.lastCreated = payload?.data ?? payload;
        });

        builder.addCase(updatePerformanceReviewAction.fulfilled, (state, action) => {
            const payload: any = action.payload;
            state.lastUpdated = payload?.data ?? payload;
        });

        builder.addCase(fetchPerformanceReviewsByUserIdAction.fulfilled, (state, action) => {
            const payload: any = action.payload;
            state.performanceReviews = payload?.data?.data || payload?.data || payload || [];
        });

        builder.addCase(fetchPastPerformanceReviewsByUserIdAction.fulfilled, (state, action) => {
            const payload: any = action.payload;
            // API shape: { statusCode, message, data: { result: [], count } }
            const root = payload?.data ?? payload;
            const list = root?.result ?? root?.data?.result ?? root?.data ?? root;
            state.pastPerformanceReviews = Array.isArray(list) ? list : [];
        });

        builder.addCase(fetchPerformanceReviewByIdAction.fulfilled, (state, action) => {
            const payload: any = action.payload;
            // Backend: { statusCode, message, data }; Serverless: { status, message, data }
            const review = payload?.data ?? payload;
            state.performanceReviewById = review ?? null;
        });

        builder.addCase(
            fetchUserDashboardPendingPerformanceReviewsAction.fulfilled,
            (state, action) => {
                const payload: any = action.payload;
                state.userDashboardPending =
                    payload?.data?.data || payload?.data || payload || [];
            }
        );

        builder.addCase(
            fetchAdminDashboardCompletedSelfAssessmentsAction.fulfilled,
            (state, action) => {
                const payload: any = action.payload;
                state.adminDashboardCompletedSelfAssessments =
                    payload?.data?.data || payload?.data || payload || [];
            }
        );
    },
});

export const { handleStatus, handlePastPerformanceReviewsStatus, handlePerformanceReviewByIdStatus } = slice.actions;

export default slice.reducer;