import type { LazyRoute } from "../helpers/mappers";
import { withRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";

export const workspaceFileRoutes: LazyRoute = {
  path: "workspacesfile",
  children: [
    withRightTab({
      path: "workspacefiles",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/WorkspaceFiles"), "WorkspaceFiles"),
      }),
    }),
    withRightTab({
      path: "workspacefilesUpload",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/WorkSpaceUpload"), "WorkSpaceUpload"),
      }),
    }),
    withRightTab({
      path: "preview",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/WorkspaceFilePreview"), "WorkspaceFilePreview"),
      }),
    }),
    withRightTab({
      path: "workspaceagendas",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/Agenda"), "Agenda"),
      }),
    }),
    withRightTab({
      path: "preview-nba",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/WorkspaceFilePreviewNBA"), "WorkspaceFilePreviewNBA"),
      }),
    }),
    withRightTab({
      path: "createnewtemplate",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/Agenda/WorkspaceAgendasTemplates"), "WorkspaceAgendasTemplates"),
      }),
    }),
    withRightTab({
      path: "agenda",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/Agenda/CreateNewTemplate"), "CreateNewTemplate"),
      }),
    }),
    withRightTab({
      path: "workspacepoll",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/CreatePoll"), "CreatePoll"),
      }),
    }),
    withRightTab({
      path: "createpoll",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/CreatePoll/WorkspacePoll"), "WorkspacePoll"),
      }),
    }),
    withRightTab({
      path: "webcams",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/WorkSpaceCameras"), "WorkSpaceCameras"),
      }),
    }),
    withRightTab({
      path: "workspacepoll/:pollId",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/Workspace/PollView"), "PollView"),
      }),
    }),
  ],
};
