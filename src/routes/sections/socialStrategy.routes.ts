import type { LazyRoute } from "../helpers/mappers";
import { withRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";

export const socialStrategyRoutes: LazyRoute = {
  path: "social-strategy-engine",
  lazy: async () => ({
    Component: lazyWithRetry(() => import("src/Layout/SocialStrategyEngineLayout"), "SocialStrategyEngineLayout"),
    handle: { showRightTab: true },
  }),
  children: [
    withRightTab({
      path: "insights",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/SocialStrategyInsights"), "SocialStrategyInsights"),
      }),
    }),
    withRightTab({
      path: "strategy",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/SocialStrategy"), "SocialStrategy"),
      }),
    }),
    {
      path: "execution",
      children: [
        withRightTab({
          index: true,
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/SocialStrategyExecution"), "SocialStrategyExecution"),
          }),
        }),
        {
          path: "social-campaign-detail/:id",
          children: [
            withRightTab({
              index: true,
              lazy: async () => ({
                Component: lazyWithRetry(
                  () => import("src/pages/SocialStrategyExecution/Pages/SocialCampaignDetail"),
                  "SocialCampaignDetail"
                ),
              }),
            }),
            withRightTab({
              path: "edit-post/:postid",
              lazy: async () => ({
                Component: lazyWithRetry(
                  () => import("src/pages/SocialStrategyExecution/Pages/EditCampaignPost"),
                  "EditCampaignPost"
                ),
              }),
            }),
            withRightTab({
              path: "edit-gmb/:postid",
              lazy: async () => ({
                Component: lazyWithRetry(
                  () => import("src/pages/SocialStrategyExecution/Pages/EditGMBCampaignPost"),
                  "EditGMBCampaignPost"
                ),
              }),
            }),
          ],
        },
      ],
    },
  ],
};
