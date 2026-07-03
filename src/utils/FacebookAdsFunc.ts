import { ServerlessSharedSocialStrategy as http } from 'src/Services/httpServerless.service';

// --------------------------------------------------------------------------------
// FACEBOOK ADS UTILITIES - Using Backend API
// Base Path: /api/v1/social-auth/ads
// --------------------------------------------------------------------------------

const ADS_API_BASE = '/social-auth/ads';

// ============================================================================
// READ OPERATIONS
// ============================================================================

/**
 * Fetches Ad Accounts associated with the user
 */
export const getAdAccounts = async () => {
    try {
        const response = await http.get(`${ADS_API_BASE}/accounts`);
        console.log("[MetaAds] Ad Accounts:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error) {
        console.error("[MetaAds] Error fetching Ad Accounts:", error);
        throw error;
    }
};

/**
 * Fetches Facebook Pages associated with the user
 */
export const getFacebookPages = async () => {
    try {
        const response = await http.get(`${ADS_API_BASE}/pages`);
        console.log("[MetaAds] Facebook Pages:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error) {
        console.error("[MetaAds] Error fetching Facebook Pages:", error);
        throw error;
    }
};

/**
 * Fetches posts from a specific Facebook Page
 * @param {string} pageId - The ID of the Facebook Page
 */
export const getPagePosts = async (pageId: string) => {
    try {
        const response = await http.get(`${ADS_API_BASE}/pages/${pageId}/posts`);
        console.log("[MetaAds] Page Posts:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error) {
        console.error("[MetaAds] Error fetching Page Posts:", error);
        throw error;
    }
};

/**
 * Fetches insights/metrics for a specific Ad Account
 * @param {string} adAccountId - The ID of the ad account (e.g., "act_123456")
 */
export const getAdAccountInsights = async (adAccountId: string) => {
    try {
        const response = await http.get(`${ADS_API_BASE}/${adAccountId}/insights`);
        console.log("[MetaAds] Ad Account Insights:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error) {
        console.error("[MetaAds] Error fetching Ad Account insights:", error);
        throw error;
    }
};

/**
 * Fetches campaigns for a specific Ad Account
 * @param {string} adAccountId 
 */
export const getAdCampaigns = async (adAccountId: string) => {
    try {
        const response = await http.get(`${ADS_API_BASE}/${adAccountId}/campaigns`);
        console.log("[MetaAds] Ad Campaigns:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error) {
        console.error("[MetaAds] Error fetching Campaigns:", error);
        throw error;
    }
};

/**
 * Fetches Ad Sets for a Campaign
 * @param {string} campaignId 
 */
export const getAdSets = async (campaignId: string) => {
    try {
        const response = await http.get(`${ADS_API_BASE}/campaign/${campaignId}/adsets`);
        console.log("[MetaAds] Ad Sets:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error) {
        console.error("[MetaAds] Error fetching Ad Sets:", error);
        throw error;
    }
};

/**
 * Fetches Ads for a Campaign
 * @param {string} campaignId 
 */
export const getAds = async (campaignId: string) => {
    try {
        const response = await http.get(`${ADS_API_BASE}/campaign/${campaignId}/ads`);
        console.log("[MetaAds] Ads:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error) {
        console.error("[MetaAds] Error fetching Ads:", error);
        throw error;
    }
};

// ============================================================================
// INSTAGRAM OPERATIONS
// ============================================================================

/**
 * Fetches Instagram accounts connected to an ad account
 * @param {string} adAccountId - The ad account id (act_123... or numeric id)
 */
export const getAdAccountInstagramAccounts = async (adAccountId: string) => {
    try {
        const response = await http.get(`${ADS_API_BASE}/instagram/accounts?ad_account=${encodeURIComponent(adAccountId)}`);
        console.log("[MetaAds] Connected Instagram Accounts:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error) {
        console.error("[MetaAds] Error fetching connected Instagram Accounts:", error);
        throw error;
    }
};

/**
 * Fetches media for a connected Instagram account
 * @param {string} instaAccountId - Instagram account id
 * @param {number} limit - max media records
 */
export const getInstagramAccountMedia = async (instaAccountId: string, limit: number = 25) => {
    try {
        const response = await http.get(`${ADS_API_BASE}/instagram/account/media?insta_account_id=${encodeURIComponent(instaAccountId)}&limit=${limit}`);
        console.log("[MetaAds] Instagram Account Media:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error) {
        console.error("[MetaAds] Error fetching Instagram account media:", error);
        throw error;
    }
};

// ============================================================================
// WRITE OPERATIONS (Manual Flow)
// ============================================================================

/**
 * Creates a new Ad Campaign
 * @param {string} adAccountId 
 * @param {object} campaignData 
 */
export const createAdCampaign = async (
    adAccountId: string,
    campaignData: {
        name: string;
        objective: string;
        status?: string;
        special_ad_categories?: string[];
        daily_budget?: number; // In cents
    }
) => {
    try {
        const response = await http.post(`${ADS_API_BASE}/${adAccountId}/campaigns`, campaignData);
        console.log("[MetaAds] Campaign Created:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error: any) {
        console.error("[MetaAds] Error creating Campaign:", error.response?.data || error);
        throw error;
    }
};

/**
 * Creates an Ad Set
 * @param {string} adAccountId 
 * @param {object} adSetData 
 */
export const createAdSet = async (
    adAccountId: string,
    adSetData: {
        campaign_id: string;
        name: string;
        daily_budget?: number;
        start_time?: string;
        status?: string;
        targeting?: any;
        billing_event: string;
        optimization_goal: string;
        bid_amount?: number;
        promoted_object?: { page_id: string };
    }
) => {
    try {
        const response = await http.post(`${ADS_API_BASE}/${adAccountId}/adsets`, adSetData);
        console.log("[MetaAds] Ad Set Created:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error: any) {
        console.error("[MetaAds] Error creating Ad Set:", error.response?.data || error);
        throw error;
    }
};

/**
 * Uploads an Ad Image
 * @param {string} adAccountId 
 * @param {File | Blob} imageFile 
 */
export const uploadAdImage = async (
    adAccountId: string,
    imageFile: File | Blob
) => {
    try {
        const formData = new FormData();
        formData.append('file', imageFile);

        const response = await http.post(
            `${ADS_API_BASE}/${adAccountId}/upload-image`,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } }
        );
        console.log("[MetaAds] Ad Image Uploaded:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error: any) {
        console.error("[MetaAds] Error uploading Ad Image:", error.response?.data || error);
        throw error;
    }
};

/**
 * Uploads an Ad Video
 * @param {string} adAccountId 
 * @param {File | Blob} videoFile 
 */
export const uploadAdVideo = async (
    adAccountId: string,
    videoFile: File | Blob
) => {
    try {
        const formData = new FormData();
        formData.append('file', videoFile);

        const response = await http.post(
            `${ADS_API_BASE}/${adAccountId}/upload-video`,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } }
        );
        console.log("[MetaAds] Ad Video Uploaded:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error: any) {
        console.error("[MetaAds] Error uploading Ad Video:", error.response?.data || error);
        throw error;
    }
};

/**
 * Creates an Ad Creative
 * @param {string} adAccountId 
 * @param {object} creativeData 
 */
export const createAdCreative = async (
    adAccountId: string,
    creativeData: {
        name: string;
        page_id: string;
        message: string;
        image_hash?: string;
        video_id?: string;
        thumbnail_url?: string;
        link?: string;
    }
) => {
    try {
        const response = await http.post(`${ADS_API_BASE}/${adAccountId}/creatives`, creativeData);
        console.log("[MetaAds] Ad Creative Created:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error: any) {
        console.error("[MetaAds] Error creating Ad Creative:", error.response?.data || error);
        throw error;
    }
};

/**
 * Creates an Ad
 * @param {string} adAccountId 
 * @param {object} adData 
 */
export const createAd = async (
    adAccountId: string,
    adData: {
        name: string;
        adset_id: string;
        creative_id: string;
        status?: string;
    }
) => {
    try {
        const response = await http.post(`${ADS_API_BASE}/${adAccountId}/ads`, adData);
        console.log("[MetaAds] Ad Created:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error: any) {
        console.error("[MetaAds] Error creating Ad:", error.response?.data || error);
        throw error;
    }
};

// ============================================================================
// WORKFLOW SHORTCUTS (One-Call Operations)
// ============================================================================

export type BoostPostItem = { type: "post"; postId: string; pageId: string };
export type ImagePostItem = { type: "image"; url: string; caption: string; pageId?: string; link: string };
export type VideoPostItem = { type: "video"; url: string; caption: string; pageId?: string; message: string; thumbnailUrl: string };
export type InstagramBoostPostItem = {
    type: "instagram_post";
    instagramMediaId: string;
    instagramAccountId: string;
    pageId: string;
};
export type UnifiedPost = BoostPostItem | ImagePostItem | VideoPostItem | InstagramBoostPostItem;

export interface CreateCampaignWorkflowPayload {
    accessToken: string;        // page or user token with ads_management
    adAccountId: string;        // e.g. act_123
    campaignName: string;
    campaignObjective: string;
    budget: number;             // daily budget in cents
    audience: any;              // targeting object
    posts: UnifiedPost[];       // see above
}

/**
 * One-call workflow to create a complete campaign with ads
 * This handles: campaign creation, ad set, creative, and ad in one API call
 */
export const createCampaignWorkflow = async (payload: CreateCampaignWorkflowPayload) => {
    try {
        const response = await http.post(`${ADS_API_BASE}/workflows/create`, payload);
        console.log("[MetaAds] Campaign Workflow Created:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error: any) {
        console.error("[MetaAds] Error in campaign workflow:", error.response?.data || error);
        throw error;
    }
};

export interface BoostPostPayload {
    pageId: string;
    postId: string;
    adAccountId: string;
    pageAccessToken?: string;
    campaignOptions?: {
        budget?: number;
        targeting?: any;
        duration?: number; // days
    };
}

/**
 * Boost an existing Facebook page post
 */
export const boostPost = async (payload: BoostPostPayload) => {
    try {
        const response = await http.post(`${ADS_API_BASE}/workflows/boost`, payload);
        console.log("[MetaAds] Post Boosted:", response.data.data || response.data);
        return response.data.data || response.data;
    } catch (error: any) {
        console.error("[MetaAds] Error boosting post:", error.response?.data || error);
        throw error;
    }
};

// ============================================================================
// HELPER: Add Post to Existing Campaign (Using Workflow)
// ============================================================================

export interface AddPostToCampaignPayload {
    adAccountId: string;
    campaignId: string;
    pageId: string;
    post: {
        type: 'image' | 'video' | 'text';
        url?: string;      // Image/Video URL or File path
        caption: string;
    };
    file?: File | Blob;  // For direct file upload
}

/**
 * Add a new post (ad) to an existing campaign
 * This is a helper that uses the manual flow endpoints
 */
export const addPostToCampaign = async (payload: AddPostToCampaignPayload) => {
    const { adAccountId, campaignId, pageId, post, file } = payload;

    try {
        let imageHash: string | undefined;
        let videoId: string | undefined;

        // 1. Upload media if file is provided
        if (file) {
            if (post.type === 'image') {
                const uploadResult = await uploadAdImage(adAccountId, file);
                imageHash = uploadResult.images ? Object.values(uploadResult.images)[0]?.hash : uploadResult.hash;
            } else if (post.type === 'video') {
                const uploadResult = await uploadAdVideo(adAccountId, file);
                videoId = uploadResult.id;
            }
        }

        // 2. Get or create ad set
        const adSets = await getAdSets(campaignId);
        let adSetId: string;

        if (adSets && adSets.length > 0) {
            adSetId = adSets[0].id;
        } else {
            // Create a default ad set
            const adSet = await createAdSet(adAccountId, {
                campaign_id: campaignId,
                name: 'Default Ad Set',
                billing_event: 'IMPRESSIONS',
                optimization_goal: 'POST_ENGAGEMENT',
                status: 'PAUSED',
                start_time: new Date(Date.now() + 3600 * 1000).toISOString(),
                promoted_object: { page_id: pageId }
            });
            adSetId = adSet.id;
        }

        // 3. Create the creative
        const creative = await createAdCreative(adAccountId, {
            name: `${post.type.toUpperCase()} Creative - ${new Date().toISOString()}`,
            page_id: pageId,
            message: post.caption,
            image_hash: imageHash,
            video_id: videoId,
            link: post.url
        });

        // 4. Create the ad
        const ad = await createAd(adAccountId, {
            name: `${post.type.toUpperCase()} Ad - ${new Date().toISOString()}`,
            adset_id: adSetId,
            creative_id: creative.id,
            status: 'PAUSED'
        });

        return ad;
    } catch (error: any) {
        console.error("[MetaAds] Error adding post to campaign:", error.response?.data || error);
        throw error;
    }
};
