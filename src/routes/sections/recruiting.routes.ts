import type { LazyRoute } from "../helpers/mappers";
import { withNoRightTab, withRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";

export const recruitingRoutes: LazyRoute = {
  path: "recruiting",
  children: [
    // ========= HUB (showRightTab: false) =========
    {
      // /recruiting hub switcher
      lazy: async () => ({
        Component: lazyWithRetry(
          () => import("src/Layout/SwitchRecruitingDropdown/switchRecruitingDropdown"),
          "switchRecruitingDropdown"
        ),
        handle: { showRightTab: false },
      }),
      children: [
        withNoRightTab({
          path: "dashboard",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/Dashboard"), "Dashboard"),
          }),
        }),
        withNoRightTab({
          path: "jobs",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/Jobs"), "Jobs"),
          }),
        }),
        withNoRightTab({
          path: "add-job",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/AddJobs"), "AddJobs"),
          }),
        }),
        withNoRightTab({
          path: "application",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/Application"), "Application"),
          }),
        }),
        withNoRightTab({
          path: "add-application",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/AddApplication"), "AddApplication"),
          }),
        }),
        withNoRightTab({
          path: "interview",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/Interviews"), "Interviews"),
          }),
        }),
        withNoRightTab({
          path: "interview-detail/:id",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/InterviewSpace"), "InterviewSpace"),
          }),
        }),
        withNoRightTab({
          path: "schedule-interview",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/SchedulerInterview"), "SchedulerInterview"),
          }),
        }),
        withNoRightTab({
          path: "update-schedule-interview/:id",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/UpdateScheduledInterview"), "UpdateScheduledInterview"),
          }),
        }),
        withNoRightTab({
          path: "offer-letter",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/OfferLetter"), "OfferLetter"),
          }),
        }),
        withNoRightTab({
          path: "offer-letter-detail/:id",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/OfferletterDetails"), "OfferletterDetails"),
          }),
        }),
        withNoRightTab({
          path: "offer-letter-new",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/OfferletterNew"), "OfferletterNew"),
          }),
        }),
      ],
    },

    // ========= DETAIL PAGES (showRightTab: true) =========
    withRightTab({
      path: "interviewers-review",
      lazy: async () => ({
        Component: lazyWithRetry(
          () => import("src/pages/Recruiting/JobEmployeeDetails/InterviewAttendeeNotesView"),
          "InterviewAttendeeNotesView"
        ),
      }),
    }),
    withRightTab({
      path: "addjobs/jobpreview",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/Recruiting/JobPreview"), "JobPreview"),
      }),
    }),
    {
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/Layout/RecruitingLayout"), "RecruitingLayout"),
        handle: { showRightTab: true },
      }),
      children: [
        withRightTab({
          path: "job-detail/:id",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/JobEmployeeDetails"), "JobEmployeeDetails"),
          }),
        }),
        withRightTab({
          path: "candidates",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/Candidates"), "Candidates"),
          }),
        }),
        withRightTab({
          path: "applicant-detail/:id",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Recruiting/ApplicationDetails"), "ApplicationDetails"),
          }),
        }),
      ],
    },
  ],
};
