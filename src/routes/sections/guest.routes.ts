import type { RouteObject } from "react-router-dom";
import React from "react";
import { withNoRightTab } from "../helpers/mappers"; // same helper you’re using elsewhere
import lazyWithRetry from "src/utils/lazyWithRetry";

import RouteErrorElement from "src/components/RouteErrorElement";

export const guestRoutes: RouteObject = {
  // <GuestGuard />
  lazy: async () => ({
    Component: lazyWithRetry(() => import("src/guards/GuestGuard"), "GuestGuard"),
  }),
  errorElement: React.createElement(RouteErrorElement),
  children: [
    {
      path: "/welcome",
      // <AppAuthLayout />
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/Layout/AppAuthLayout"), "AppAuthLayout"),
      }),
      children: [
        withNoRightTab({
          path: "setup",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/AccountSetup"), "AccountSetup"),
          }),
        }),
      ],
    },

    {
      path: "/auth",
      // <AppAuthLayout />
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/Layout/AppAuthLayout"), "AppAuthLayout"),
      }),
      children: [
        withNoRightTab({
          path: "login",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Login"), "Login"),
          }),
        }),
        withNoRightTab({
          path: "onboarding",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Onboarding"), "Onboarding"),
          }),
        }),
        {
          path: "self-onboarding",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/SelfOnboarding/layout"), "SelfOnboardingLayout"),
          }),
          children: [
            {
              index: true,
              lazy: async () => ({
                Component: lazyWithRetry(() => import("src/pages/SelfOnboarding/layout"), "SelfOnboardingLayout"),
              }),
            },
            withNoRightTab({
              path: "domain-and-password-setup",
              lazy: async () => ({
                Component: lazyWithRetry(() => import("src/pages/SelfOnboarding/pages/DomainandPasswordSetup"), "DomainandPasswordSetup"),
              }),
            }),
            withNoRightTab({
              path: "account-creation-process",
              lazy: async () => ({
                Component: lazyWithRetry(() => import("src/pages/SelfOnboarding/pages/AccountCreationProcess"), "AccountCreationProcess"),
              }),
            }),
            withNoRightTab({
              path: "onboarding-complete",
              lazy: async () => ({
                Component: lazyWithRetry(() => import("src/pages/SelfOnboarding/pages/OnboardingComplete"), "OnboardingComplete"),
              }),
            }),
          ],
        },
        withNoRightTab({
          path: "domain-provisioning",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/SelfOnboarding/pages/DomainProvisioning"), "DomainProvisioning"),
          }),
        }),
        withNoRightTab({
          path: "forgetPassword",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/ForgetPassword"), "ForgetPassword"),
          }),
        }),
        withNoRightTab({
          path: "otp",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/Otp"), "Otp"),
          }),
        }),
        withNoRightTab({
          path: "resetPassword",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/ResetPassword"), "ResetPassword"),
          }),
        }),
        withNoRightTab({
          path: "business-info",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/components/BusinessInfoMain"), "BusinessInfoMain"),
          }),
        }),
      ],
    },
    {
      path: "/self-onboarding",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/Layout/AppAuthLayout"), "AppAuthLayout"),
      }),
      children: [
        {
          path: "bundles/:id",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/SelfOnboardingBundle/layout"), "SelfOnboardingBundleLayout"),
          }),
          children: [
            {
              index: true,
              lazy: async () => ({
                Component: () => null,
              }),
            },
            withNoRightTab({
              path: "domain-and-password-setup",
              lazy: async () => ({
                Component: lazyWithRetry(() => import("src/pages/SelfOnboardingBundle/pages/DomainandPasswordSetup"), "DomainandPasswordSetupBundle"),
              }),
            }),
            withNoRightTab({
              path: "account-creation-process",
              lazy: async () => ({
                Component: lazyWithRetry(() => import("src/pages/SelfOnboardingBundle/pages/AccountCreationProcess"), "AccountCreationProcessBundle"),
              }),
            }),
            withNoRightTab({
              path: "onboarding-complete",
              lazy: async () => ({
                Component: lazyWithRetry(() => import("src/pages/SelfOnboardingBundle/pages/OnboardingComplete"), "OnboardingCompleteBundle"),
              }),
            }),
          ],
        },
        withNoRightTab({
          path: "domain-provisioning",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/SelfOnboardingBundle/pages/DomainProvisioning"), "DomainProvisioningBundle"),
          }),
        }),
      ],
    },
    {
      path: "/account-setup",
      lazy: async () => ({
        Component: (await import("src/Layout/AppAuthLayout")).default,
      }),
      children: [
        withNoRightTab({
          path: "user",
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/pages/UserAccountSetup"), "UserAccountSetup"),
          }),
        }),
      ],
    },
  ],
};
