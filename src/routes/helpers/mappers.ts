import type { RouteObject } from "react-router-dom";

export type LazyRoute = RouteObject & {
  lazy?: () => Promise<{ Component: React.ComponentType<any>; handle?: any }>;
};

// attach showRightTab=false by default
export const withNoRightTab = <T extends LazyRoute>(r: T): T => ({
  ...r,
  handle: { ...(r.handle ?? {}), showRightTab: false },
});

// attach showRightTab=true
export const withRightTab = <T extends LazyRoute>(r: T): T => ({
  ...r,
  handle: { ...(r.handle ?? {}), showRightTab: true },
});

// convenience map helpers
export const mapNoRightTab = (routes: LazyRoute[]) => routes.map(withNoRightTab);
export const mapRightTab = (routes: LazyRoute[]) => routes.map(withRightTab);
