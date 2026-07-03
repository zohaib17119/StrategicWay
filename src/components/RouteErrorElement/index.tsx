import { useEffect } from 'react';
import { useRouteError } from 'react-router-dom';
import ErrorScreen from 'src/components/ErrorScreen';

function isRecoverableAssetError(err: unknown): boolean {
  const e: any = err as any;
  const msg = String(e?.message || e || '');
  const name = String(e?.name || '');
  return (
    name === 'ChunkLoadError' ||
    msg.includes('ChunkLoadError') ||
    msg.includes('Loading chunk') ||
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Importing a module script failed') ||
    msg.includes('Unable to preload CSS')
  );
}

export default function RouteErrorElement() {
  const error = useRouteError();

  useEffect(() => {
    if (isRecoverableAssetError(error)) {
      try {
        const flagKey = 'reloaded-on-chunk-error';
        const didReload = sessionStorage.getItem(flagKey) === 'true';
        if (!didReload) {
          sessionStorage.setItem(flagKey, 'true');
          window.location.replace(window.location.href);
        }
      } catch {}
    }
  }, [error]);

  return <ErrorScreen />;
}

