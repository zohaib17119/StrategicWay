import type { LazyRoute } from "../helpers/mappers";
import { withNoRightTab, withRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";

export const campaignRoutes: LazyRoute = {
  path: "campaign",
  children: [
    // ---------- Browsing / Lists (showRightTab: false) ----------
    {
      // keep as a simple group of pages without right tab
      children: [
        withNoRightTab({
          path: "view",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Campaign/ViewCampaign"), "ViewCampaign"),
          }),
        }),
        withNoRightTab({
          path: "search-campaign",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/SearchCampaign"), "SearchCampaign"),
          }),
        }),
        withNoRightTab({
          path: "workspace-list",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/WorkspaceList"), "WorkspaceList"),
          }),
        }),
        withNoRightTab({
          path: "matchup-list",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/RenderSports"), "RenderSports"),
          }),
        }),
      ],
    },

    // ---------- Create / Edit / Detail (showRightTab: true) ----------
    {
      children: [
        withRightTab({
          path: "create-campaigns",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Campaign/CreateCampaign"), "CreateCampaign"),
          }),
        }),
        withRightTab({
          path: "edit-campaign/:id",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Campaign/EditCampaign"), "EditCampaign"),
          }),
        }),
        withRightTab({
          path: "detail/:id",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Campaign/CampaignDetail"), "CampaignDetail"),
          }),
        }),
        withRightTab({
          path: "campaign-review",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Campaign/CampaignReview"), "CampaignReview"),
          }),
        }),
      ],
    },
  ],
};
