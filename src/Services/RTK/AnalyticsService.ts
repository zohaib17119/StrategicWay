import { cfyLearningAPI } from "./cfyAPI";

// Analytics Dashboard Data Types - Matching exact API structure
export interface AnalyticsKpis {
  totalStudents: number;
  activeCourses: number;
  completionRate: number;
  avgStudyTimeHours: number;
}

export interface DistributionItem {
  completed: number;
  inProgress: number;
  notStarted: number;
  total: number;
}

export interface GlobalDistribution {
  completed: number;
  inProgress: number;
  notStarted: number;
  total: number;
}

export interface PerformanceItem {
  courseId: string;
  title: string;
  enrollments: number;
  completions: number;
  inProgress: number;
}

export interface RecentActivityItem {
  user: {
    firstName: string;
    lastName: string;
    profilePicUrl?: string;
  };
  course: {
    title: string;
  };
  at: string;
  type: string;
}

export interface TopPerformerUser {
  userId: string;
  firstName: string;
  lastName: string;
  profilePicUrl?: string;
  completionRate: number;
  coursesCompleted: number;
  coursesStarted: number;
}

export interface TopPerformers {
  userId: string;
  firstName: string;
  lastName: string;
  profilePicUrl?: string;
  completionRate: number;
  coursesCompleted: number;
  coursesStarted: number;
}

export interface TrendDataPoint {
  views: number;
  date: string;
  activeLearners: number;
  newUsers: number;
}

export interface UserEngagementDataPoint {
  date: string;
  activeLearners: number;
  enrollments: number;
}

export interface AnalyticsDashboardData {
  kpis: AnalyticsKpis;
  distribution: DistributionItem;
  globalDistribution: GlobalDistribution;
  performance: PerformanceItem[];
  recentActivity: {
    items: RecentActivityItem[];
  };
  selectedCourseId: string;
  topPerformers: TopPerformers[];
  trends: {
    series: TrendDataPoint[];
  };
  userEngagements: {
    series: UserEngagementDataPoint[];
  };
  message: string;
  statusCode: string;
}

export const AnalyticsService = cfyLearningAPI.injectEndpoints({
  endpoints: (builder) => ({
    getAnalyticsDashboard: builder.query<AnalyticsDashboardData, void>({
      query: () => ({
        url: "/lessonProgress/admin/dashboard",
        method: "GET",
      }),
      transformResponse: (response: any) => {
        // Backend: { statusCode, message, data: dashboard }; serverless: { status, message, data: dashboard }
        return response?.data?.data ?? response?.data ?? response;
      },
      providesTags: ["Analytics"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetAnalyticsDashboardQuery } = AnalyticsService;