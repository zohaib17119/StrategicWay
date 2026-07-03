import type { LazyRoute } from "../helpers/mappers";
import { withRightTab } from "../helpers/mappers";
import lazyWithRetry from "src/utils/lazyWithRetry";

export const crmRoutes: LazyRoute = {
  path: "crm",
  children: [
    withRightTab({
      index: true,
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/CRM"), "CRM"),
      }),
    }),
    withRightTab({
      path: "add-contact",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/CRM/AddContact"), "AddContact"),
      }),
    }),
    withRightTab({
      path: "lead-details",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/CRM/CustomerDetails"), "CustomerDetails"),
      }),
    }),
    withRightTab({
      path: "add-list",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/CRM/ListTab/AddList"), "AddList"),
      }),
    }),
    withRightTab({
      path: "create-deal",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/CRM/DealsTab/CreateDeal"), "CreateDeal"),
      }),
    }),
    withRightTab({
      path: "deal-details",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/CRM/DealsTab/DealDetails"), "DealDetails"),
      }),
    }),
    withRightTab({
      path: "email",
      lazy: async () => ({
        Component: lazyWithRetry(() => import("src/pages/CRM/Email"), "Email"),
      }),
    }),
  ],
};
