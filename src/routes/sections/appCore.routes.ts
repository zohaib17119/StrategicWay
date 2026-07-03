import type { LazyRoute } from "../helpers/mappers";
import { mapNoRightTab, withNoRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";

//Core Routes that doesn't need to show Right Tab

export const appCoreRoutes: LazyRoute[] = mapNoRightTab([
  {
    index: true,
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Home"), "Home"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "financial",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Financial"), "Financial"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "dashboard-financial",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/BookkeepingDashboard"), "BookkeepingDashboard"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "goal",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Goal"), "Goal"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "spaces",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Spaces"), "Spaces"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "allgoals",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/AllGoals"), "AllGoals"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "community",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Community"), "Community"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "learning",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Learning"), "Learning"),
      handle: { showRightTab: false },
    }),
  },
  withNoRightTab({
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/Layout/LearningLayout"), "LearningLayout"),
    }),
    children: [
      withNoRightTab({
        path: "interactive-avatar",
        lazy: async () => ({
          Component: lazyWithRetry(() => import("src/pages/InteractiveAvatar"), "InteractiveAvatar"),
        }),
      }),
      withNoRightTab({
        path: "interactive-learning-ai",
        lazy: async () => ({
          Component: lazyWithRetry(() => import("src/pages/InteractiveLearningAI"), "InteractiveLearning"),
        }),
      }),
      withNoRightTab({
        path: "interactive-tutor-ai",
        lazy: async () => ({
          Component: lazyWithRetry(() => import("src/pages/InteractiveTutorAI"), "InteractiveTutorAI"),
        }),
      }),
      withNoRightTab({
        path: "learning-course/:id",
        lazy: async () => ({
          Component: lazyWithRetry(() => import("src/pages/LearningCourseDetail"), "CreateModuleLearning"),
        }),
      }),
      withNoRightTab({
        path: "create-new-course",
        lazy: async () => ({
          Component: lazyWithRetry(() => import("src/pages/CreateNewCourse"), "CreateNewCourse"),
        }),
      }),

    ]
  }),

  withNoRightTab({
    path: "video-course-form",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/VideoCourseForm"), "VideoCourseForm"),
    }),
  }),
  withNoRightTab({
    path: "edit-video-course-form/:id",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/EditVideoCourseForm"), "EditVideoCourseForm"),
    }),
  }),
  {
    path: "generating-lessons-and-scripts/:id",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/GeneratingLessonsAndScripts"), "GeneratingLessonsAndScripts"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "ai-interactive-course-form",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/CreateAiVideoHeygen"), "CreateAiVideoHeygen"),
      handle: { showRightTab: false },
    }),
  },
  withNoRightTab({
    path: "edit-ai-interactive-course-form/:id",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/EditAiCourseForm"), "EditAiCourseForm"),
      handle: { showRightTab: false },
    }),
  }),
  {
    path: "certifications",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Certifications"), "Certifications"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "certificate-detail/:id",
    lazy: async () => ({
      Component: lazyWithRetry(
        () => import("src/pages/User/Learning/Certifications/CertificateDetail"),
        "CertificateDetail"
      ),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "create-new",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/CreateNew"), "CreateNew"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "new-event",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/NewEvent"), "NewEvent"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "resource-group",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/resourceGroup"), "resourceGroup"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "social-feed",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Community/socialFeed"), "socialFeed"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "connections",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Community/Connections"), "Connections"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "followers",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Community/FollowersList"), "FollowersList"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "following",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Community/FollowingList"), "FollowingList"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "learning-courses",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/LearningCourse"), "Tabs"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "profile",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/ProfileInstructor"), "ProfileInstructor"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "search-results",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/SearchResults"), "SearchResults"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "user-profile",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/UserProfile"), "UserProfile"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "social-feed/live-stream/:id",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Community/LiveStream"), "LiveStream"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "community/profile/:id",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Community/User"), "User"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "events",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Events"), "Events"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "onboarding-plans",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/OnboardingPlans"), "OnboardingPlans"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "search",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/GlobalSearch"), "GlobalSearch"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "community/workspace-list",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/WorkspaceList"), "WorkspaceList"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "create-goal",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/CreateGoal"), "CreateGoal"),
      handle: { showRightTab: false },
    }),
  },
  {
    path: "event/live",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/LiveEvent"), "LiveEvent"),
      handle: { showRightTab: false },
    }),
  },

]);

