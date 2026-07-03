
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../store";
import { deleteSocialStrategyCampaignAction, disconnectSocialAccountAction, fetchConnectedSocialAccountsAction, getAllSocialStrategyCampaignAction, getSocialStrategyCampaignDetailAction, getSocialStrategyCampaignPostDetailAction, getSocialStrategyCampaignPostVideoAction, postFacebookAccountDetailsAction, postInstagramAccountDetailsAction, postSocialStrategyCampaignAction,postToTiktokinAction, postToLinkedinAction, updateSocialCampaignDetailAction, updateSocialCampaignStatusAction, updateSocialStrategyCampaignPostDetailAction, fetchSocialInsightsAction, getAllPerformanceGoalsAction, updateChannelStrategyAction } from "src/store/apps/socialStrategy";
import { useEffect } from "react";
import {  Pagination } from "src/types/api";
import { IchannelStrategy, IpostFacebookAccountData, IpostInstagramAccountData } from "src/types/socialStrategy";
import { useAuth } from "src/hooks/useAuth";


export const useSocialStrategy = (serviceId: string | null) => {
    const dispatch = useDispatch<AppDispatch>();
    const store = useSelector((state: RootState) => state.socialStrategy);
    const { user: currentUser } = useAuth();

    useEffect(() => {
        if (!serviceId?.length) return
        dispatch(getSocialStrategyCampaignDetailAction(serviceId))
    }, [serviceId])

    const getAllSocialCampaign = async (pagination: Pagination) => {
        return dispatch(getAllSocialStrategyCampaignAction({
            pagination,
            userId: currentUser?._id,
            businessId: currentUser?.businessId
        }));
    };
    const getCampaignDetailbyId = async (id: string) => {
        return dispatch(getSocialStrategyCampaignDetailAction(id))
    }
    const postSocialStrategyCampaign = async (data: any) => {
        return dispatch(postSocialStrategyCampaignAction(data));
    };

    const getSocialStrategyDetailsCampaign = async (campaignId: string) => {
        return dispatch(getSocialStrategyCampaignDetailAction(campaignId));
    };

    const deleteSocialStrategyCampaign = async (id: string) => {
        return dispatch(deleteSocialStrategyCampaignAction({ id, businessId: currentUser?.businessId }));
    };

    const updateSocialCampaignStatus = async (id: string) => {
        return dispatch(updateSocialCampaignStatusAction({ campaignId: id, businessId: currentUser?.businessId }));
    };
    const updateSocialCampaignDetail = async (id: string, body: any) => {
        return dispatch(updateSocialCampaignDetailAction({ 
            id, 
            body,
            userId: currentUser?._id,
            businessId: currentUser?.businessId
        }));
    };
    const getCampaignPostDetailbyId = async (campaignId: string, postId: string, type: string) => {
        return dispatch(getSocialStrategyCampaignPostDetailAction({ campaignId, postId, type, businessId: currentUser?.businessId }));
    };
    const updateCampaignPostDetailbyId = async (
        campaignId: string,
        postId: string,
        type: string,
        body: any,
        campaignType: string = "POST_CAMPAIGN"
    ) => {
        return dispatch(
            updateSocialStrategyCampaignPostDetailAction({
                campaignId,
                postId,
                businessId: currentUser?.businessId,
                type,
                body,
                campaignType,
            })
        );
    };
    const getCampaignPostVideobyId = async (videoUuid: string) => {
        return dispatch(getSocialStrategyCampaignPostVideoAction(videoUuid));
    };
    // getAll performance goals
    const getAllPerformanceGoals = async (pagination: Pagination) => {
        return dispatch(getAllPerformanceGoalsAction(pagination));
    }
    // patch the channel strategy
    const updateChannelStrategy = async (body: IchannelStrategy) => {
        return dispatch(updateChannelStrategyAction(body));
    }

    const fetchConnectedSocialAccounts = async () => {
        return dispatch(fetchConnectedSocialAccountsAction({
            userId: currentUser?._id,
            businessId: currentUser?.businessId
        }));
    };

    const disconnectSocialAccount = async (platform: string) => {
        return dispatch(disconnectSocialAccountAction(platform));
    }

    const postFacebookAccountDetails = async (data: IpostFacebookAccountData) => {
        return dispatch(postFacebookAccountDetailsAction(data));
    };

    const postInstagramAccountDetails = async (data: IpostInstagramAccountData) => {
        return dispatch(postInstagramAccountDetailsAction(data));
    };


    const postToLinkedin = async (data: any) => {
        return dispatch(postToLinkedinAction(data));
    };

    const postToTiktok = async (data: any) => {
        return dispatch(postToTiktokinAction(data));
    };


    const getSocialInsights = async () => {
        return dispatch(fetchSocialInsightsAction());
    };



    return {
        store,
        getAllSocialCampaign,
        postSocialStrategyCampaign,
        getCampaignDetailbyId,
        getSocialStrategyDetailsCampaign,
        getCampaignPostDetailbyId,
        updateCampaignPostDetailbyId,
        getCampaignPostVideobyId,
        getAllPerformanceGoals,
        updateChannelStrategy,
        deleteSocialStrategyCampaign,
        updateSocialCampaignStatus,
        updateSocialCampaignDetail,
        fetchConnectedSocialAccounts,
        disconnectSocialAccount,
        postFacebookAccountDetails,
        postInstagramAccountDetails,

        postToLinkedin,
        postToTiktok,
        getSocialInsights
    };
};
