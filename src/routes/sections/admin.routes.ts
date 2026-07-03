import type { RouteObject } from "react-router-dom";
import { withNoRightTab, withRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";

export const adminRoutes: RouteObject = {
  path: "admin",
  children: [
    // ---------- Builder / Authoring (no right tab) ----------
    withNoRightTab({
      path: "create-survey",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/CreateSurvey"), "CreateSurvey"),
      }),
    }),
    withNoRightTab({
      path: "edit-survey/:id",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/EditSurvey"), "EditSurvey"),
      }),
    }),

    // ---------- Report (right tab) ----------
    withRightTab({
      path: "survey-report/:id",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/Admin/Survey/Report"), "Report"),
      }),
    }),
  ],
};
