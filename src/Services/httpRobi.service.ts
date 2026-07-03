/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";
import cookies from "src/utils/cookies";
import { getSessionToken, pushToQueue, refreshToken } from "./http.service";

const instance = axios.create({
  baseURL: import.meta.env.VITE_ROBI_API_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});
// Add a request interceptor
instance.interceptors.request.use(function (config: any) {
  return {
    ...config,
    headers: {
      "X-Request-Origin": window.location.origin,
    },
  };
});

const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

export const newRobiServer = axios.create({
  baseURL: import.meta.env.VITE_NEW_ROBI_API_URL,
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    "app-id": import.meta.env.VITE_APP_ID,
    "X-Timezone": timezone,
  },
});

// interceptor for newRobiServer
newRobiServer.interceptors.request.use(function (config: any) {
  config.headers["X-Request-Origin"] =
    window.location.hostname === "localhost"
      ? "http://localhost:5173"
      : window.location.origin;

  const sessionToken = getSessionToken();
  if (sessionToken) config.headers.Authorization = `Bearer ${sessionToken}`;
  else delete config.headers.Authorization;

  return config;
});

// ---- Response Interceptor: token refresh on 401 ----
newRobiServer.interceptors.response.use(
  (res) => res,
  async (error: any) => {
    const status = error?.response?.status;
    const original = error.config as any;

    if (status !== 401 || original?._retry) {
      return Promise.reject(error);
    }

    const newAccess = await new Promise<string | null>((resolve) => {
      pushToQueue(resolve);
      refreshToken();
    });

    if (!newAccess) {
      return Promise.reject(error);
    }

    original._retry = true;
    const sessionToken = getSessionToken();
    if (sessionToken) original.headers.Authorization = `Bearer ${sessionToken}`;
    else if (newAccess) original.headers.Authorization = `Bearer ${newAccess}`;
    return axios(original);
  }
);

export default instance;