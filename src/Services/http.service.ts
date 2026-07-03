// http.service.ts
import axios from "axios";
// @ts-ignore
import cookies from "src/utils/cookies";

let globalAbortCtrl = new AbortController();
let loggingOut = false;

function resetRequestController() {
  globalAbortCtrl = new AbortController();
}

export function cancelAllRequests() {
  try {
    globalAbortCtrl.abort();
  } catch {}
}

export function beginLogoutBlockNewRequests() {
  loggingOut = true; // block new requests
  cancelAllRequests(); // cancel in-flight
}

export function finishLogoutUnblock() {
  loggingOut = false; // allow requests again (after full logout flow)
  resetRequestController(); // new controller for next session
}

// (unchanged) mergeAbortSignals...
function mergeAbortSignals(
  a?: AbortSignal | null,
  b?: AbortSignal | null
): AbortSignal | undefined {
  if (!a && !b) return undefined;
  if (!a) return b ?? undefined;
  if (!b) return a ?? undefined;
  const ctrl = new AbortController();
  const onAbortA = () => ctrl.abort(a.reason);
  const onAbortB = () => ctrl.abort(b.reason);
  if (a.aborted) ctrl.abort(a.reason);
  if (b.aborted) ctrl.abort(b.reason);
  a.addEventListener("abort", onAbortA, { once: true });
  b.addEventListener("abort", onAbortB, { once: true });
  return ctrl.signal;
}
const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const instance = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_URL,
  withCredentials: true,
  
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    "app-id": import.meta.env.VITE_APP_ID,
    "X-Timezone": timezone
  },
});



const SESSION_STORAGE_KEY = `__Secure-session-v1.${import.meta.env.VITE_APP_ID}.mapping`;

/** Get session token from localStorage (saved on login; cookie not readable on live). */
export function getSessionToken(): string | undefined {
  const value = localStorage.getItem(SESSION_STORAGE_KEY);
  return value != null && value !== "" ? value : undefined;
}

/** Call this after login with the session value from the login API response. */
export function setSessionToken(token: string) {
  localStorage.setItem(SESSION_STORAGE_KEY, token);
}

instance.interceptors.request.use((config: any) => {
  // 1) hard block during logout
  if (loggingOut && config?.headers?.["X-Bypass-Cancel"] !== "1") {
    // prevent any new request from leaving the browser while logging out
    const err: any = new axios.Cancel("Blocked: logging out");
    err.__blockedByLogout = true;
    throw err;
  }

  if (!config.headers) config.headers = {};

  // 2) Authorization header only (session cookie value as Bearer)
  const sessionToken = getSessionToken();
  if (sessionToken) config.headers.Authorization = `Bearer ${sessionToken}`;
  else delete config.headers.Authorization;

  config.headers["X-Request-Origin"] = window.location.hostname === "localhost" ? "http://localhost:5173" : window.location.origin;

  if (config?.headers?.["X-Bypass-Cancel"] !== "1") {
    config.signal = mergeAbortSignals(config.signal, globalAbortCtrl.signal);
  }

  return config;
});

export default instance;

export const ApiSession = {
  cancelAllRequests,
  resetRequestController,
  beginLogoutBlockNewRequests,
  finishLogoutUnblock,
  setTokens,
  setSessionToken,
  hardLogout
};




// ---- Token Helpers (session cookie only; no accessToken) ----
const REFRESH_KEY = "refreshToken";

function getRefreshToken() {
  return localStorage.getItem(REFRESH_KEY);
}

function setTokens(access: string, refresh: string) {
  cookies.set("accessToken", access, { path: "/" });
  localStorage.setItem(REFRESH_KEY, refresh);
}

function clearSessionToken() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
}

function hardLogout() {
  try {
    beginLogoutBlockNewRequests();
    clearSessionToken();
    localStorage.removeItem(REFRESH_KEY);
    localStorage.removeItem("workspaceRoom");
    window.location.href = "/auth/login";
  } finally {
    finishLogoutUnblock();
  }
}

// ---- NEW: Refresh logic (single-flight) ----
let isRefreshing = false;
let refreshPromise: Promise<string | null> | null = null;
const refreshQueue: Array<(token: string | null) => void> = [];

export function pushToQueue(cb: (token: string | null) => void) {
  refreshQueue.push(cb);
}
function resolveQueue(token: string | null) {
  refreshQueue.forEach((cb) => cb(token));
  refreshQueue.length = 0;
}

export async function refreshToken(): Promise<string | null> {
  if (isRefreshing && refreshPromise) return refreshPromise;

  isRefreshing = true;

  refreshPromise = (async () => {
    const rt = getRefreshToken();
    if (!rt) {
      resolveQueue(null);
      return null;
    }

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/auth/refresh-token`,
        {},
        {
          headers: {
            Authorization: `Bearer ${rt}`,
            "X-Request-Origin": "stg",
          },
        }
      );

      const data = res.data?.data || res.data;
      const tokens = data?.tokens;
      if (!tokens?.accessToken || !tokens?.refreshToken) {
        resolveQueue(null);
        return null;
      }

      setTokens(tokens.accessToken, tokens.refreshToken);
      resolveQueue(tokens.accessToken);
      return tokens.accessToken;
    } catch {
      resolveQueue(null);
      return null;
    } finally {
      isRefreshing = false;
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

// ---- NEW: Response Interceptor (ADDED WITHOUT REMOVING OLD) ----
instance.interceptors.response.use(
  (res) => res,
  async (error: any) => {
    const status = error?.response?.status;
    const original = error.config as any;

    // Not unauthenticated or already retried
    if (status !== 401 || original?._retry) {
      return Promise.reject(error);
    }

    // Queue while refreshing
    const newAccess = await new Promise<string | null>((resolve) => {
      pushToQueue(resolve);
      if (!isRefreshing) refreshToken();
    });

    if (!newAccess) {
      // hardLogout();
      return Promise.reject(error);
    }

    // Retry with new token (session or refreshed access)
    original._retry = true;
    const sessionToken = getSessionToken();
    if (sessionToken) original.headers.Authorization = `Bearer ${sessionToken}`;
    else if (newAccess) original.headers.Authorization = `Bearer ${newAccess}`;
    return axios(original);
  }
);

