// src/utils/lazyWithRetry.ts
import { lazy as reactLazy, ComponentType, LazyExoticComponent } from "react";

type ComponentImport<T extends ComponentType<any>> = () => Promise<{ default: T }>;

/**
 * lazyWithRetry wraps React.lazy to classify chunk-load errors.
 * It does NOT reload itself; instead it throws a tagged error so a
 * top-level ErrorBoundary can decide whether to reload or show a UI.
 */
export default function lazyWithRetry<T extends ComponentType<any>>(
  componentImport: ComponentImport<T>,
  name: string
): LazyExoticComponent<T> {
  return reactLazy<T>(async () => {
    try {
      // Try loading the component
      const module = await componentImport();
      return module;
    } catch (error: any) {
      const msg = error?.message || "";
      // Detect chunk load failures or fetch errors
      if (
        (msg.includes("Loading chunk") ||
          msg.includes("Failed to fetch dynamically imported module"))
      ) {
        // Throw a specialized error that the RootErrorBoundary can detect
        const e = new Error(`ChunkLoadError: ${name}`);
        (e as any).name = 'ChunkLoadError';
        throw e;
      }
      // Non-chunk errors: rethrow so boundaries can catch
      throw error;
    }
  });
}
