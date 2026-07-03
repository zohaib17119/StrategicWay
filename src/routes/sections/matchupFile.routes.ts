import type { LazyRoute } from "../helpers/mappers";
import { withRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";

export const matchupFileRoutes: LazyRoute = {
  path: "matchupfile",
  children: [
    withRightTab({
      path: "matchupfiles",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/MatchupFiles"), "MatchupFiles"),
      }),
    }),
    withRightTab({
      path: "matchupfilesUpload",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/WorkSpaceUpload"), "WorkSpaceUpload"),
      }),
    }),
    withRightTab({
      path: "preview",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/WorkspaceFilePreviewMLB"), "WorkspaceFilePreviewMLB"),
      }),
    }),
    withRightTab({
      path: "preview-mlb",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/WorkspaceFilePreviewMLB"), "WorkspaceFilePreviewMLB"),
      }),
    }),
    withRightTab({
      path: "preview-nba",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/WorkspaceFilePreviewNBA"), "WorkspaceFilePreviewNBA"),
      }),
    }),
    withRightTab({
      path: "preview-nfl",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/WorkspaceFilePreviewNFL"), "WorkspaceFilePreviewNFL"),
      }),
    }),
  ],
};
