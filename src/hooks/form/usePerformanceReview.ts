import { useCallback } from "react";

import { useAppDispatch, useAppSelector } from "../../store";
import type { CreatePerformanceReviewBody } from "../../Services/performancereview.service";
import {
  createPerformanceReviewAction,
  fetchAdminDashboardCompletedSelfAssessmentsAction,
  fetchPastPerformanceReviewsByUserIdAction,
  fetchPerformanceReviewsByUserIdAction,
  fetchPerformanceReviewByIdAction,
  fetchUserDashboardPendingPerformanceReviewsAction,
  handleStatus,
  handlePastPerformanceReviewsStatus,
  handlePerformanceReviewByIdStatus,
  updatePerformanceReviewAction,
} from "../../store/apps/performanceReview";

function normalizeToList(value: any): any[] {
  if (!value) return [];

  // Already a list
  if (Array.isArray(value)) return value;

  // Common API shapes
  if (Array.isArray(value?.data?.data)) return value.data.data;
  if (Array.isArray(value?.data)) return value.data;
  if (Array.isArray(value?.result?.data)) return value.result.data;
  if (Array.isArray(value?.result)) return value.result;
  if (Array.isArray(value?.items)) return value.items;

  // Sometimes the API returns a single object under `data`
  if (value?.data && typeof value.data === "object") return [value.data];

  // Last resort: if it looks like a single item, wrap it
  if (typeof value === "object") return [value];
  return [];
}

export function useCreatePerformanceReview() {
  const dispatch = useAppDispatch();

  const status = useAppSelector((state) => state.performanceReviews.status);
  const isCreating = status === "pending";

  const createPerformanceReview = useCallback(
    async (payload: CreatePerformanceReviewBody) => {
      return dispatch(createPerformanceReviewAction(payload)).unwrap();
    },
    [dispatch]
  );

  const resetStatus = useCallback(() => {
    dispatch(handleStatus("idle"));
  }, [dispatch]);

  return {
    createPerformanceReview,
    status,
    isCreating,
    resetStatus,
  };
}

export function usePerformanceReviewDashboard() {
  const dispatch = useAppDispatch();

  const status = useAppSelector((state) => state.performanceReviews.status);
  const userDashboardPendingRaw = useAppSelector(
    (state) => state.performanceReviews.userDashboardPending
  );
  const adminDashboardCompletedRaw = useAppSelector(
    (state) => state.performanceReviews.adminDashboardCompletedSelfAssessments
  );

  const userDashboardPending = normalizeToList(userDashboardPendingRaw);
  const adminDashboardCompletedSelfAssessments = normalizeToList(
    adminDashboardCompletedRaw
  );

  const fetchUserDashboardPending = useCallback(
    async () => {
      return dispatch(
        fetchUserDashboardPendingPerformanceReviewsAction()
      ).unwrap();
    },
    [dispatch]
  );

  const fetchAdminDashboardCompletedSelfAssessments = useCallback(async () => {
    return dispatch(fetchAdminDashboardCompletedSelfAssessmentsAction()).unwrap();
  }, [dispatch]);

  return {
    status,
    isLoading: status === "pending",
    userDashboardPending,
    adminDashboardCompletedSelfAssessments,
    fetchUserDashboardPending,
    fetchAdminDashboardCompletedSelfAssessments,
  };
}

export function usePerformanceReviewByUser() {
  const dispatch = useAppDispatch();

  const status = useAppSelector((state) => state.performanceReviews.status);
  const performanceReviewsRaw = useAppSelector(
    (state) => state.performanceReviews.performanceReviews
  );

  const performanceReviews = normalizeToList(performanceReviewsRaw);

  const fetchByUserId = useCallback(
    async (userId: string, statusParam: string = "ACTIVE") => {
      return dispatch(
        fetchPerformanceReviewsByUserIdAction({ userId, status: statusParam })
      ).unwrap();
    },
    [dispatch]
  );

  return {
    status,
    isLoading: status === "pending",
    performanceReviews,
    fetchByUserId,
  };
}

export function useUpdatePerformanceReview() {
  const dispatch = useAppDispatch();

  const status = useAppSelector((state) => state.performanceReviews.status);
  const isUpdating = status === "pending";

  const updatePerformanceReview = useCallback(
    async (performanceReviewId: string, body: any) => {
      return dispatch(
        updatePerformanceReviewAction({ performanceReviewId, body })
      ).unwrap();
    },
    [dispatch]
  );

  const resetStatus = useCallback(() => {
    dispatch(handleStatus("idle"));
  }, [dispatch]);

  return {
    status,
    isUpdating,
    updatePerformanceReview,
    resetStatus,
  };
}

export function usePastPerformanceReviews() {
  const dispatch = useAppDispatch();

  const status = useAppSelector((state) => state.performanceReviews.pastPerformanceReviewsStatus);
  const pastReviewsRaw = useAppSelector((state) => state.performanceReviews.pastPerformanceReviews);

  const pastPerformanceReviews = normalizeToList(pastReviewsRaw);

  const fetchPastByUserId = useCallback(
    async (userId: string) => {
      return dispatch(fetchPastPerformanceReviewsByUserIdAction({ userId })).unwrap();
    },
    [dispatch]
  );

  const resetStatus = useCallback(() => {
    dispatch(handlePastPerformanceReviewsStatus("idle"));
  }, [dispatch]);

  return {
    status,
    isLoading: status === "pending",
    pastPerformanceReviews,
    fetchPastByUserId,
    resetStatus,
  };
}

export function usePerformanceReviewById() {
  const dispatch = useAppDispatch();

  const status = useAppSelector((state) => state.performanceReviews.performanceReviewByIdStatus);
  const performanceReviewById = useAppSelector((state) => state.performanceReviews.performanceReviewById);

  const fetchById = useCallback(
    async (performanceReviewId: string) => {
      return dispatch(fetchPerformanceReviewByIdAction({ performanceReviewId })).unwrap();
    },
    [dispatch]
  );

  const resetStatus = useCallback(() => {
    dispatch(handlePerformanceReviewByIdStatus("idle"));
  }, [dispatch]);

  return {
    status,
    isLoading: status === "pending",
    performanceReviewById,
    fetchById,
    resetStatus,
  };
}
