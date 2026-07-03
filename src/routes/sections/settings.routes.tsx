import type { LazyRoute } from "../helpers/mappers";
import { withNoRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";
import SettingGuard from "src/guards/SettingGuard";

export const settingsRoutes: LazyRoute = {
    element: <SettingGuard />,
    children: [
        withNoRightTab({
            path: "setting",
            lazy: async () => ({
                Component: lazyWithRetry(() => import("src/Layout/AppSettingLayout"), "AppSettingLayout"),
            }),
            children: [
                {
                    index: true,
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/profileSetting"), "profileSetting"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "business-setting",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/BusinessSetting"), "BusinessSetting"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "message-requests",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/Notification"), "Notification"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "my-campaigns",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/Notification"), "Notification"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "my-workspaces",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/Notification"), "Notification"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "reset-password",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/PasswordReset"), "PasswordReset"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "business-setting",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/BusinessSetting"), "BusinessSetting"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "manage-users",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/ManageEmployees"), "ManageEmployees"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "add-user",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/AddUser"), "AddUser"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "manage-business",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/ManageBusiness"), "ManageBusiness"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "content-organization",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/ContentOrganization"), "ContentOrganization"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "edit-user/:id",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/EditEmployee"), "EditEmployee"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "view-user/:id",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/ViewEmployee"), "ViewEmployee"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "reset-password/:id",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/ResetPasswordByAdmin"), "ResetPasswordByAdmin"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "bulk-reset-password",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/BulkResetPassword"), "BulkResetPassword"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "jobs",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/JobsAndDepartments"), "JobsAndDepartments"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "backup-users",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/BackupEmployees"), "BackupEmployees"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "backup-departments",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/JobsAndDepartments/BackupDepartment"), "BackupDepartment"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "password-reset",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/ResetPasswordSendOtp"), "ResetPasswordSendOtp"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "otp",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/VerifyOtp"), "VerifyOtp"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "new-password",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/ResetPasswordByOtp"), "ResetPasswordByOtp"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "getcrmdata",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/ConnectCrm"), "ConnectCrm"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "direct-reports",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/DirectReports"), "DirectReports"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "event-type",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/EventType"), "EventType"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "account-sync",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/AccountSync"), "AccountSync"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "twofactor-auth",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/TwoFactorAuth"), "TwoFactorAuth"),
                        handle: { showRightTab: false },
                    }),
                },
                {
                    path: "templates-editor",
                    lazy: async () => ({
                        Component: lazyWithRetry(() => import("src/pages/AccountSetting/TemplatesEditor"), "TemplatesEditor"),
                        handle: { showRightTab: false },
                    }),
                },
            ],
        }),
    ],
};
