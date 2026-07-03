import { useCallback } from "react";
import { toast } from "react-toastify";
import { useGetAnalyticsDashboardQuery } from "src/Services/RTK/AnalyticsService";
import type { AnalyticsDashboardData } from "src/Services/RTK/AnalyticsService";

const apiErrorMessage = (e: any) => e?.data?.message ?? e?.error ?? e?.data ?? "Request failed";

export const useAnalytics = () => {
  const {
    data: analyticsData,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetAnalyticsDashboardQuery();

  const handleRefresh = useCallback(async () => {
    try {
      await refetch().unwrap();
      toast.success("Analytics data refreshed successfully");
    } catch (e: any) {
      toast.error(apiErrorMessage(e));
      throw e;
    }
  }, [refetch]);

  // Provide default structure if no data
  const defaultData: AnalyticsDashboardData = {
    kpis: {
      totalStudents: 0,
      activeCourses: 0,
      completionRate: 0,
      avgStudyTimeHours: 0,
    },
    distribution: {
      completed: 0,
      inProgress: 0,
      notStarted: 0,
      total: 0,
    },
    globalDistribution: {
      completed: 0,
      inProgress: 0,
      notStarted: 0,
      total: 0,
    },
    performance: [],
    recentActivity: {
      items: [],
    },
    selectedCourseId: "",
    topPerformers: [],
    trends: {
      series: [],
    },
    userEngagements: {
      series: [],
    },
    message: "",
    statusCode: "",
  };

  return {
    // Data with exact API structure
    analyticsData: analyticsData || defaultData,
    
    // Loading states
    isLoading,
    isFetching,
    isError,
    error,
    
    // Actions
    refetch: handleRefresh,
  };
};