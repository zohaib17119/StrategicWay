import type { RouteObject } from "react-router-dom";
import lazyWithRetry from "src/utils/lazyWithRetry";
import React from "react";
import RouteErrorElement from "src/components/RouteErrorElement";

// We’re using route-level `lazy` for wrappers too.
// Vendor branch keeps its own ToastProvider, Guard and Layout.

export const vendorRoutes: RouteObject = {
  // <ToastProvider />
  lazy: async () => ({
    Component: lazyWithRetry(
      () => import("src/context/ToastContext").then((m) => ({ default: m.ToastProvider as any })),
      "ToastProvider"
    ),
  }),
  errorElement: React.createElement(RouteErrorElement),
  children: [
    {
      // <VendorAuthGuard />
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/guards/VendorAuthGuard"), "VendorAuthGuard"),
      }),
      children: [
        {
          // <VendorLayout />
          lazy: async () => ({
            Component: lazyWithRetry(() => import("src/Layout/VendorLayout"), "VendorLayout"),
          }),
          children: [
            {
              path: "vendor-log",
              lazy: async () => ({
                Component: lazyWithRetry(() => import("src/pages/VendorLog"), "VendorLog"),
              }),
            },
            {
              path: "view-vendors-log-for-VendorOnly",
              lazy: async () => ({
                Component: lazyWithRetry(
                  () =>
                    import(
                      "src/pages/Admin/AdminHome/Components/VendorsLog/ViewVendorsLogForVendorOnly"
                    ),
                  "ViewVendorsLogForVendorOnly"
                ),
              }),
            },
            {
              path: "text-editor-for-vendor",
              lazy: async () => ({
                Component: lazyWithRetry(
                  () =>
                    import(
                      "src/pages/DataMatching/Editor/RobiDataMatchingEditorPageForVendors"
                    ),
                  "RobiDataMatchingEditorPageForVendors"
                ),
              }),
            },
          ],
        },
      ],
    },
  ],
};
