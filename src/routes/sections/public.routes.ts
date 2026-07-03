import type { RouteObject } from "react-router-dom";
import { withNoRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";

export const publicRoutes: RouteObject[] = [
  withNoRightTab({
    path: "*",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/AuthAnd404ErrorsPage"), "AuthAnd404ErrorsPage"),
    }),
  }),
  withNoRightTab({
    path: "/shared/survey",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/BCSShare"), "BCSShare"),
    }),
  }),
  withNoRightTab({
    path: "/chat/open/asset/:id",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/OpenAssetPreview"), "OpenAssetPreview"),
    }),
  }),
  withNoRightTab({
    path: "/open/job/:id",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/openJobApplication"), "openJobApplication"),
    }),
  }),
  withNoRightTab({
    path: "/interview/schedule-meeting/:id",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/Recruiting/InterviewScheduleMeeting"), "InterviewScheduleMeeting"),
    }),
  }),
  withNoRightTab({
    path: "/sales/guest/schedule-meeting/:id",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/SalesScheduleMeetingGuest"), "SalesScheduleMeetingGuest"),
    }),
  }),
  withNoRightTab({
    path: "/ai-agents/docs",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/RobiAgentsDocs"), "RobiAgentsDocs"),
    }),
  }),
  withNoRightTab({
    path: "/event/instant-meeting/:id",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/EventInstantMeeting"), "EventInstantMeeting"),
    }),
  }),
  withNoRightTab({
    path: "/event/schedule-meeting/:id",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/EventScheduleMeeting"), "EventScheduleMeeting"),
    }),
  }),
  withNoRightTab({
    path: "questionForm/:id?",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/QuestionsForm"), "QuestionsForm"),
    }),
  }),
  withNoRightTab({
    path: "thank-you",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/ThankYou"), "ThankYou"),
    }),
  }),
  withNoRightTab({
    path: "meeting-thank-you",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/InterviewThankYou"), "InterviewThankYou"),
    }),
  }),
  withNoRightTab({
    path: "robi-sales-consultant",
    lazy: async () => ({
      Component: lazyWithRetry(() => import("src/pages/RobiAiSalesConsultant"), "RobiAiSalesConsultant"),
    }),
  }),
];
