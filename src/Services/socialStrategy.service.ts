/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from 'axios'
import { IchannelStrategy, IpostFacebookAccountData, IpostInstagramAccountData } from 'src/types/socialStrategy';
import { ServerlessSharedGoals, ServerlessSharedSocialStrategy } from './httpServerless.service';

const SocialStrategyService = {

    getAllSocialStrategyCampaign({ page, limit, query = '', userId, businessId }: { page: number, limit: number, query?: string, userId?: string, businessId?: string }): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.get(`/social-strategy-campaign?page=${page}&limit=${limit}&status=${query}`);
    },

    postSocialStrategyCampaign(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.post('/social-strategy-campaign/', body);
    },

    getOneSocialStrategyCampaign(campaignId: any): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.get(`/social-strategy-campaign/${campaignId}`);
    },
    getSocialStrategyCampaignPostDetail({ campaignId, postId, type, businessId }): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.get(`/social-strategy-campaign/campaign/post?campaignId=${campaignId}&postId=${postId}&type=${type}`);
    },
    getSocialStrategyCampaignPostVideo(campaignId: string): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.get(`/social-strategy-campaign/campaign/video/${campaignId}`);
    },
    updateSocialStrategyCampaignPostDetail({
        campaignId,
        postId,
        type,
        businessId,
        body,
        campaignType,
    }: {
        campaignId: string;
        postId: string;
        type: string;
        businessId: string;
        body: any;
        campaignType?: string;
    }): Promise<AxiosResponse<any, any>> {
        const ct =
            campaignType != null && String(campaignType).length > 0
                ? `&campaignType=${encodeURIComponent(String(campaignType))}`
                : "";
        return ServerlessSharedSocialStrategy.patch(
            `/social-strategy-campaign/campaign/post?campaignId=${campaignId}&postId=${postId}&type=${type}${ct}`,
            body
        );
    },
    activateCampaign({ campaignId, businessId }: { campaignId: string, businessId: string }): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.patch(`/social-strategy-campaign/activate/${campaignId}`);
    },
    updateCampaign({ id, body, userId, businessId }): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.patch(`/social-strategy-campaign/${id}`, body);
    },

    delete({ id, businessId }: { id: string, businessId: string }): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.delete(`/social-strategy-campaign/${id}`);
    },
    //performance goals api
    getAllPerformanceGoals({ page, limit, query = '' }: { page: number, limit: number, query?: string }): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedGoals.get(`v1/performance-goal/marketing?page=${page}&limit=${limit}&status=${query}`);
    },

    //patch the channel strategy
    updateChannelStrategy(body: IchannelStrategy): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.patch('/social-auth/channel-strategy', body);
    },

    fetchConnectedSocialAccounts({ userId, businessId }: { userId?: string, businessId?: string }): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.get('/social-auth');
    },

    disconnectSocialAccount(platform: string): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.delete(`/social-auth/disconnect?account=${platform}`);
    },

    postFacebookAccountDetails(body: IpostFacebookAccountData): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.post('/social-auth/facebook/save-page', body);
    },

    postInstagramAccountDetails(body: IpostInstagramAccountData): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.post('/social-auth/instagram/save-account', body);
    },

    postToLinkedin(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.post('/social-auth/post/linkedin', body);
    },
    postToTiktok(body: any): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.post('/social-auth/post/tiktok', body);
    },

    fetchSocialInsights(): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSocialStrategy.get('/social-auth/insights');
    },
};

export default SocialStrategyService;
