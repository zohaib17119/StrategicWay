const MAX_AGE_MS = 15 * 60 * 1000; // 15 minutes
const REFRESH_BUFFER_MS = 2 * 60 * 1000; // refresh 2 minutes before expiry

let driftMs: number | null = null;
let initPromise: Promise<number> | null = null;

const cache = { drift: 0, ts: 0 };
const loadCachedDrift = (): { drift: number; ts: number } | null => {
  if (!cache.ts) return null;
  return { drift: cache.drift, ts: cache.ts };
};

const saveCachedDrift = (value: number) => {
  cache.drift = value;
  cache.ts = Date.now();
};

export const initTimeSync = async (): Promise<number> => {
  if (driftMs !== null) return driftMs;
  const cached = loadCachedDrift();
  if (cached !== null) {
    driftMs = cached.drift;
    const age = Date.now() - cached.ts;
    if (age > MAX_AGE_MS - REFRESH_BUFFER_MS) {
      // refresh in background but keep current drift until new arrives
      void refreshDrift();
    }
    return driftMs;
  }
  if (initPromise) return initPromise;

  initPromise = (async () => {
    await refreshDrift();
    return driftMs ?? 0;
  })();

  return initPromise;
};

export const getSyncedNow = (): number => {
  if (driftMs === null) {
    const cached = loadCachedDrift();
    driftMs = cached !== null ? cached.drift : 0;
  }
  return Date.now() + (driftMs || 0);
};

const refreshDrift = async (): Promise<void> => {
  try {
    const res = await fetch("https://time.now/developer/api/ip");
    const data = await res.json();
    const serverMs = typeof data?.unixtime === "number"
      ? data.unixtime * 1000
      : Date.parse(data?.datetime || "");
    if (Number.isFinite(serverMs)) {
      driftMs = serverMs - Date.now();
      saveCachedDrift(driftMs);
    }
  } catch {
    // keep existing drift on failure
  }
};
