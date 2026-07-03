// src/components/RootErrorBoundary.tsx
import React, { Component, ReactNode } from 'react';
import ErrorScreen from 'src/components/ErrorScreen';

function isChunkLoadError(error: unknown): boolean {
  const err: any = error as any;
  const msg = String(err?.message || err || "");
  const name = String(err?.name || "");
  return (
    name === 'ChunkLoadError' ||
    msg.includes('Loading chunk') ||
    msg.includes('ChunkLoadError') ||
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Importing a module script failed') ||
    msg.includes('Unable to preload CSS')
  );
}

type Props = {
  children?: ReactNode;
};

type State = {
  hasError: boolean;
  error?: Error;
};

export class RootErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  // Update state so the next render shows the fallback UI
  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  // You can also log error details here or send to a monitoring service
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Attempt recovery on stale chunk errors by reloading once
    if (isChunkLoadError(error)) {
      try {
        const flagKey = 'reloaded-on-chunk-error';
        const didReload = sessionStorage.getItem(flagKey) === 'true';
        if (!didReload) {
          sessionStorage.setItem(flagKey, 'true');
          // Use replace to avoid bfcache issues and ensure hard navigation
          window.location.replace(window.location.href);
          return;
        }
      } catch {}
    }
    console.error('Uncaught error in RootErrorBoundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // Render your ErrorScreen (you could pass this.state.error if you want)
      return <ErrorScreen />;
    }

    // No error — render children normally
    return this.props.children!;
  }
}
