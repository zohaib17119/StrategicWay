import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import { AppDispatch, RootState } from "../../store";
import {
  fetchGoalsStatsByUserId,
  fetchTaskStatsByUserId,
} from "../../store/apps/performanceReviewDashboard";

export const usePerformanceReviewDashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const store = useSelector(
    (state: RootState) => state.performanceReviewDashboard
  );

  const getGoalsStats = useCallback(
    async (params: {
      startDate: string;
      endDate: string;
      userId: string;
    }) => {
      return dispatch(fetchGoalsStatsByUserId(params));
    },
    [dispatch]
  );

  const getTaskStats = useCallback(
    async (params: {
      startDate: string;
      endDate: string;
      userId: string;
    }) => {
      return dispatch(fetchTaskStatsByUserId(params));
    },
    [dispatch]
  );

  return {
    store,
    getGoalsStats,
    getTaskStats,
  };
};
