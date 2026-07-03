import requests from "src/Services/http.service";

export interface InstagramBusinessAccountOption {
  value: string;
  label: string;
  pageId?: string;
  pageName?: string;
  pageAccessToken?: string;
  profilePictureUrl?: string;
}

export interface InstagramProfileInsightValue {
  metric: string;
  title: string;
  value: number | string | null;
  period?: string;
  endTime?: string;
}

export interface InstagramMediaInsightItem {
  id: string;
  mediaType?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  username?: string;
  caption?: string;
  permalink?: string;
  timestamp?: string;
  likeCount?: number;
  commentsCount?: number;
  insights: Record<string, number | null>;
}

interface ApiErrorLike {
  response?: {
    data?: {
      message?: string;
      error?: {
        message?: string;
      };
    };
  };
  message?: string;
}

const parseApiError = (error: unknown, fallback: string): Error => {
  const typed = error as ApiErrorLike;
  const message =
    typed?.response?.data?.error?.message ||
    typed?.response?.data?.message ||
    typed?.message ||
    fallback;
  return new Error(message);
};

const unwrapData = <T>(response: unknown, fallback: T): T => {
  const top = (response as { data?: { data?: T } | T })?.data;
  if (top?.data !== undefined) {
    return top.data as T;
  }
  if (top !== undefined) {
    return top as T;
  }
  return fallback;
};

export const normalizeAccessToken = (rawToken: string): string => {
  if (!rawToken) return "";
  return rawToken
    .replace(/^Bearer\s+/i, "")
    .replace(/^"+|"+$/g, "")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim();
};

export const fetchInstagramBusinessAccounts = async (
  accessToken?: string
): Promise<InstagramBusinessAccountOption[]> => {
  void accessToken;
  try {
    const response = await requests.get("/social-auth/instagram/insights/accounts");
    return unwrapData<InstagramBusinessAccountOption[]>(response, []);
  } catch (error: unknown) {
    throw parseApiError(error, "Failed to fetch Instagram accounts.");
  }
};

export const fetchInstagramProfileInsights = async (
  instagramAccountId: string,
  accessToken?: string,
  pageAccessToken?: string
): Promise<InstagramProfileInsightValue[]> => {
  void accessToken;
  void pageAccessToken;
  try {
    const response = await requests.get("/social-auth/instagram/insights/profile", {
      params: { instagramAccountId },
    });
    return unwrapData<InstagramProfileInsightValue[]>(response, []);
  } catch (error: unknown) {
    throw parseApiError(error, "Failed to fetch profile insights.");
  }
};

export const fetchInstagramMediaInsights = async (
  instagramAccountId: string,
  accessToken?: string,
  pageAccessToken?: string,
  limit = 6
): Promise<InstagramMediaInsightItem[]> => {
  void accessToken;
  void pageAccessToken;
  try {
    const response = await requests.get("/social-auth/instagram/insights/media", {
      params: { instagramAccountId, limit },
    });
    return unwrapData<InstagramMediaInsightItem[]>(response, []);
  } catch (error: unknown) {
    throw parseApiError(error, "Failed to fetch media insights.");
  }
};
