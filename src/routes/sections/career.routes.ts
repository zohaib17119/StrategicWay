import type { LazyRoute } from "../helpers/mappers";
import { withRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";

export const careerRoutes: LazyRoute = {
  path: "career",
  children: [
    // Main layout branch
    {
      // parent layout for /career/careersite/*
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/Layout/CareerSiteLayout"), "CareerSiteLayout"),
        handle: { showRightTab: true },
      }),
      children: [
        withRightTab({
          path: "careersite/templates-list",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/CareerSite"), "CareerSite"),
          }),
        }),
        withRightTab({
          path: "careersite/create-site",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/CareerSite/CreateSite"), "CreateSite"),
          }),
        }),
        withRightTab({
          path: "careersite/get-all-sites",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/CareerSite/GetAllSites"), "GetAllSites"),
          }),
        }),
        withRightTab({
          path: "careersite/get-career-sites",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/CareerSite/GetCareerSites"), "GetCareerSites"),
          }),
        }),
        withRightTab({
          path: "careersite/profile",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/CareerSite/CareerSiteAccountProfile"), "CareerSiteAccountProfile"),
          }),
        }),
        withRightTab({
          path: "careersite/permission",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/CareerSite/CareerSitePermission"), "CareerSitePermission"),
          }),
        }),
        withRightTab({
          path: "careersite/applications",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/CareerSite/CareerSiteApplications"), "CareerSiteApplications"),
          }),
        }),
      ],
    },

    {
      path: "careersite",
      children: [
        withRightTab({
          path: "create-site",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/CareerSite/CreateSite"), "CreateSite"),
          }),
        }),
        withRightTab({
          path: "get-all-sites",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/CareerSite/GetAllSites"), "GetAllSites"),
          }),
        }),
        withRightTab({
          path: "get-career-sites",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/CareerSite/GetCareerSites"), "GetCareerSites"),
          }),
        }),
      ],
    },
  ],
};
