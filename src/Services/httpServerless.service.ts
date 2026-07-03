import axios, { AxiosInstance } from "axios";

const createClient = (baseURL: string): AxiosInstance => {
  const instance = axios.create({
    baseURL,
    withCredentials: true,
    headers: { Accept: "application/json", "Content-Type": "application/json" },
  });

  instance.interceptors.request.use((config: any) => {
    config.headers = {
      ...config.headers,
      "app-id": import.meta.env.VITE_APP_ID,
    };
    return config;
  });

  return instance;
};

export const ServerlessAuth = createClient(import.meta.env.VITE_SERVERLESS_AUTH_URL as string);
export const ServerlesBilling = createClient(import.meta.env.VITE_SERVERLESS_BILLING_URL as string);
export const ServerlesPayment = createClient(import.meta.env.VITE_SERVERLESS_PAYMENT_URL as string);
export const ServerlessCore = createClient(import.meta.env.VITE_SERVERLESS_CORE_URL as string);
export const ServerlessUser = createClient(import.meta.env.VITE_SERVERLESS_USER_URL as string);

// Shared Services
export const ServerlessSharedCultureCheck = createClient(import.meta.env.VITE_SERVERLESS_SHARED_CULTURE_CHECK_URL as string);
export const ServerlessSharedConfiguration = createClient(import.meta.env.VITE_SERVERLESS_SHARED_CONFIGURATION_URL as string);
export const ServerlessSharedGoals = createClient(import.meta.env.VITE_SERVERLESS_SHARED_GOALS_URL as string);
export const ServerlessSharedWorkspace = createClient(import.meta.env.VITE_SERVERLESS_SHARED_WORKSPACE_URL as string);
export const ServerlessSharedAssets = createClient(import.meta.env.VITE_SERVERLESS_SHARED_ASSETS_URL as string);
export const ServerlessSharedUser = createClient(import.meta.env.VITE_SERVERLESS_SHARED_USER_URL as string);
export const ServerlessSharedLearningAi = createClient(import.meta.env.VITE_SERVERLESS_SHARED_LEARNING_AI_URL as string);
export const ServerlessSharedSequence = createClient(import.meta.env.VITE_SERVERLESS_SHARED_SEQUENCE_URL as string);
export const ServerlessSharedCrm = createClient(import.meta.env.VITE_SERVERLESS_SHARED_CRM_URL as string);
export const ServerlessSharedCommunity = createClient(import.meta.env.VITE_SERVERLESS_SHARED_COMMUNITY_URL as string);
export const ServerlessSharedCampaign = createClient(import.meta.env.VITE_SERVERLESS_SHARED_CAMPAIGN_URL as string);
export const ServerlessSharedRecruitment = createClient(import.meta.env.VITE_SERVERLESS_SHARED_RECRUITMENT_URL as string);
export const ServerlessSharedSites = createClient(import.meta.env.VITE_SERVERLESS_SHARED_SITES_URL as string);
export const ServerlessSharedSurvey = createClient(import.meta.env.VITE_SERVERLESS_SHARED_SURVEY_URL as string);
export const ServerlessSharedLearning = createClient(import.meta.env.VITE_SERVERLESS_SHARED_LEARNING_URL as string);
export const ServerlessSharedPerformanceReview = createClient(import.meta.env.VITE_SERVERLESS_SHARED_PERFORMANCE_REVIEW_URL as string);
export const ServerlessSharedSocialStrategyCampaign = createClient(import.meta.env.VITE_SERVERLESS_SOCIAL_STRATEGY_CAMPAIGN_URL as string);
export const ServerlessSharedSocialStrategy = createClient(import.meta.env.VITE_SERVERLESS_SHARED_SOCIAL_STRATEGY_URL as string);
export const ServerlessPresentation = createClient(import.meta.env.VITE_SERVERLESS_SHARED_PRESENTATION_URL as string);
export const ServerlessRecommendations = createClient(import.meta.env.VITE_SERVERLESS_SHARED_RECOMMENDATIONS_URL as string);

export const ServerlessSharedBookkeeping = createClient(import.meta.env.VITE_SERVERLESS_SHARED_BOOKKEEPING_URL as string);
export const ServerlessSharedCalender = createClient(import.meta.env.VITE_SERVERLESS_SHARED_CALENDAR_URL as string);
export const ServerlessSharedBusiness = createClient(import.meta.env.VITE_SERVERLESS_SHARED_BUSINESS_URL as string);