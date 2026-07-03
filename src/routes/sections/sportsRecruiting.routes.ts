import type { LazyRoute } from "../helpers/mappers";
import { withNoRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";

export const sportsRecruitingRoutes: LazyRoute = {
  path: "sports-recruiting",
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
        Component: lazyWithRetry(
          () => import("src/pages/SportsRecruiting/SportsDashboard"),
          "SportsDashboard"
        ),
      }),
    }),
    {
      path: "team-needs",
      children: [
        withNoRightTab({
          index: true,
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/SportsRecruiting/TeamNeeds"), "TeamNeeds"),
          }),
        }),
        {
          path: "add-position",
          children: [
            withNoRightTab({
              index: true,
              lazy: async () => ({
                Component: lazyWithRetry(() => import("src/pages/SportsRecruiting/AddPosition"), "AddPosition"),
              }),
            }),
            withNoRightTab({
              path: "position-preview/:id",
              lazy: async () => ({
                Component: lazyWithRetry(
                  () => import("src/pages/SportsRecruiting/PositionDetailsPreview"),
                  "PositionDetailsPreview"
                ),
              }),
            }),
          ],
        },
      ],
    },
    withNoRightTab({
      path: "draft",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/SportsRecruiting/Draft"), "Draft"),
      }),
    }),
    withNoRightTab({
      path: "free-agents",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/SportsRecruiting/FreeAgents"), "FreeAgents"),
      }),
    }),
    withNoRightTab({
      path: "interview",
      lazy: async () => ({
        Component: lazyWithRetry(
          () => import("src/pages/SportsRecruiting/SportsInterviews"),
          "SportsInterviews"
        ),
      }),
    }),
    withNoRightTab({
      path: "interview-detail/:id",
      lazy: async () => ({
        Component: lazyWithRetry(
          () => import("src/pages/SportsRecruiting/InterviewSpace"),
          "InterviewSpace"
        ),
      }),
    }),
    withNoRightTab({
      path: "schedule-interview",
      lazy: async () => ({
        Component: lazyWithRetry(
          () => import("src/pages/SportsRecruiting/ApplicantSchedulerInterview"),
          "ApplicantSchedulerInterview"
        ),
      }),
    }),
    withNoRightTab({
      path: "update-schedule-interview/:id",
      lazy: async () => ({
        Component: lazyWithRetry(
          () => import("src/pages/SportsRecruiting/UpdateScheduledInterview"),
          "UpdateScheduledInterview"
        ),
      }),
    }),
    withNoRightTab({
      path: "scouting-reports",
      lazy: async () => ({
        Component: lazyWithRetry(
          () => import("src/pages/SportsRecruiting/ScoutingReports"),
          "ScoutingReports"
        ),
      }),
    }),
  ],
};
