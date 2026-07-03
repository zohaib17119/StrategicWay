import { useEffect } from "react";
import React from "react";

// Need to remove Cache busting: Poll version.json and reload if new version detected
function CacheBuster({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const checkVersion = async () => {
      try {
        const res = await fetch('/version.json', { cache: 'no-store' });
        const { version } = await res.json();
        const current = localStorage.getItem('app_version');
        if (current && current !== version) {
          console.log('🟡 New version detected, reloading app...');
          localStorage.setItem('app_version', version);
          window.location.reload();
        } else {
          localStorage.setItem('app_version', version);
        }
      } catch (err) {
        console.log('Version check failed:', err);
      }
    };

    // ✅ Check once when app mounts
    checkVersion();

    // ✅ Check when tab becomes visible
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        checkVersion();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);
  return <>{children}</>;
}


export default CacheBuster;