export type SocialPlatform =
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'linkedin'
  | 'tiktok'
  | 'twitter'
  | 'threads'
  | 'pinterest';

export interface SocialAccountDetail {
  access_token: string | null;
  refresh_token: string | null;
  email: string | null;
  token_expiry?: number | null;
}

export interface SocialAccountConnection {
  _id: string;
  userId: string;
  businessId: string;
  isDeleted: boolean;
  createdBy: string;
  updatedBy: string;
  createdAt: string;
  updatedAt: string;
  [key in SocialPlatform]: SocialAccountDetail;
}

export interface IpostFacebookAccountData {
  value: string;
  label: string;
  logo?: string;
  accessToken: string;
}

export interface IpostInstagramAccountData {
  value: string;
  label: string;
  pageId: string;
  accessToken: string;
}

// channel strategy type
export interface IchannelStrategy {
  platformKey: SocialPlatform;
  values: {
    primaryAudience: string;
    currentFocus: string;
    postingFrequency: string;
    primaryGoal: string;
  };
}
