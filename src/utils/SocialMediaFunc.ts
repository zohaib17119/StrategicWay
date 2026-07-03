
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";

// Instagram API Utilities

/**
 * Creates a media container for Instagram uploading
 * @param {string} instagramAccountId - The Instagram Business Account ID
 * @param {string} imageUrl - HTTPS URL of the image to upload
 * @param {string} caption - Caption for the post
 * @param {string} accessToken - Invalidated User Access Token
 */
export const createInstaMediaContainer = async (instagramAccountId: string, imageUrl: string, caption: string, accessToken: string) => {
    try {
        const response = await axios.post(
            `https://graph.instagram.com/v18.0/${instagramAccountId}/media`,
            null,
            {
                params: {
                    image_url: imageUrl,
                    caption: caption,
                    access_token: accessToken
                }
            }
        );
        // console.log("createInstaMediaContainer response", response.data)
        return response.data;
    } catch (error) {
        console.log("Error creating Instagram media container:", error);
        throw error;
    }
};

/**
 * Publishes a previously created media container
 * @param {string} instagramAccountId - The Instagram Business Account ID
 * @param {string} creationId - The ID of the media container to publish
 * @param {string} accessToken - Invalidated User Access Token
 */
export const publishInstaMediaContainer = async (instagramAccountId: string, creationId: string, accessToken: string) => {
    try {
        // console.log(
        //   "publishInstaMediaContainer",
        //   instagramAccountId,
        //   "creationId",
        //   creationId,
        //   "accessToken",
        //   typeof accessToken,
        //   accessToken?.slice?.(0, 6)
        // );
        const response = await axios.post(
            `https://graph.instagram.com/v18.0/${instagramAccountId}/media_publish`,
            null,
            {
                params: {
                    creation_id: creationId,
                    access_token: accessToken
                }
            }
        );
        return { id: creationId };
    } catch (error) {
        console.log("Error publishing Instagram media:", error);
        throw error;
    }
};

/**
 * Creates a post on a Facebook Page
 * @param {string} pageId - The Facebook Page ID
 * @param {string} url - HTTPS URL of the image to upload
 * @param {string} message - Caption/Message for the post
 * @param {string} accessToken - Page Access Token
 */
export const createFacebookPagePost = async (pageId: string, url: string, message: string, accessToken: string) => {
    try {
        const response = await axios.post(
            `https://graph.facebook.com/v18.0/${pageId}/photos`,
            null,
            {
                params: {
                    url: url,
                    caption: message,
                    access_token: accessToken
                }
            }
        );
        return response.data;
    } catch (error) {
        console.log("Error creating Facebook page post:", error);
        throw error;
    }
};


export const getUserPages = async (userAccessToken: string) => {
    try {
        const res = await axios.get(
            `https://graph.facebook.com/v23.0/me/accounts?fields=id,name,access_token`,
            { 
                params: { access_token: userAccessToken },
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
            
        return res.data?.data || [];
        
    } catch (error) {
        console.error("Error fetching Facebook pages:", error);
        
        // Handle specific error cases
        if (error.response?.status === 401) {
            throw new Error("Invalid Facebook access token");
        } else if (error.response?.status === 403) {
            throw new Error("Insufficient permissions to access Facebook pages");
        } else {
            throw new Error("Failed to fetch Facebook pages");
        }
    }
};

export const getInstaAccounts = async (access_token: string) => {
    const pages = await axios.get(
        'https://graph.facebook.com/v23.0/me/accounts',
        {
        params: {
            access_token: access_token,
            fields: 'id,global_brand_page_name,access_token,connected_instagram_account,instagram_business_account,whatsapp_number',
        },
        }
    );
    const igAccounts = pages?.data?.data?.filter((val: any) => Boolean(val?.instagram_business_account))
    let igAccountsWithUserName = [];
    for (const val of igAccounts) {
        try {
        const response = await axios.get(
            `https://graph.facebook.com/v23.0/${val?.instagram_business_account?.id}`,
            {
            params: {
                fields: 'id,username',
                access_token: val?.access_token
            }
            }
        );
        const info = response.data;
        console.log("igAccountsWithUserName.push", {
            ...val,
            igUserName: info?.username ?? val?.global_brand_page_name
        });
        
        igAccountsWithUserName.push({
            ...val,
            igUserName: info?.username ?? val?.global_brand_page_name
        });
        return igAccountsWithUserName
        } catch (error: any) {
        console.error("Error occurred while fetching Instagram account information:", error?.response?.data || error?.message);
        return []
        }
    }
    return []
}

import { ScheduleEnums } from "src/pages/Calendar/CustomEvent";
import { getChatResponse } from "src/pages/RobiConsultant/openai-assistant";

/**
 * Transform campaign data for calendar display with platform filtering
 * @param {Array} campaigns - Raw campaign data
 * @param {string} selectedPlatform - Selected platform filter ('all' or specific platform)
 * @returns {Array} Processed campaigns for calendar
 */
export const processCampaignsForCalendar = (campaigns = [], selectedPlatform = 'all') => {
  if (!campaigns?.length) return [];

  const compiledCampaigns = [];

  campaigns.forEach((campaignInfo) => {
    // Apply platform filter
    if (selectedPlatform !== 'all') {
      const campaignPlatforms = campaignInfo?.platforms || [];
      if (!campaignPlatforms.includes(selectedPlatform)) {
        return;
      }
    }

    // Extract campaign date
    const campaignDate = campaignInfo?.scheduledDate ||
      campaignInfo?.publishDate ||
      campaignInfo?.createdAt;

    if (!campaignDate) return;

    const startTime = new Date(campaignDate);
    const endTime = new Date(startTime.getTime() + (2 * 60 * 60 * 1000)); // 2 hours duration

    const isExecuted = campaignInfo?.isExecuted;
    const campaignId = campaignInfo?._id;

    compiledCampaigns.push({
      ...campaignInfo,
      id: campaignId,
      event_id: campaignId,
      title: campaignInfo?.name || "Untitled Campaign",
      start: startTime,
      end: endTime,
      type: ScheduleEnums.SocialCampaign,
      extendedProps: {
        type: ScheduleEnums.SocialCampaign,
        data: campaignInfo,
        platforms: campaignInfo?.platforms || [],
        status: campaignInfo?.status,
        isExecuted,
        _id: campaignId,
      },
      clickable: isExecuted,
    });
  });

  return compiledCampaigns;
};

/**
 * Fetch campaigns with error handling and loading state management
 * @param {Function} getAllSocialCampaign - API function to fetch campaigns
 * @param {Object} params - Query parameters
 * @param {Function} setIsLoading - Loading state setter
 * @returns {Promise} Promise that resolves when fetch is complete
 */
export const fetchCampaignsWithLoading = async (getAllSocialCampaign, params, setIsLoading) => {
  if (!getAllSocialCampaign || typeof setIsLoading !== 'function') {
    console.error('Invalid parameters provided to fetchCampaignsWithLoading');
    return;
  }

  setIsLoading(true);
  
  try {
    await getAllSocialCampaign(params);
  } catch (error) {
    console.error("Error fetching campaigns:", error);
    throw error; // Re-throw to allow component-level error handling
  } finally {
    setIsLoading(false);
  }
};

/**
 * Create campaign fetch parameters
 * @param {string} platformFilter - Selected platform filter
 * @param {number} page - Page number
 * @param {number} limit - Items per page
 * @returns {Object} Query parameters object
 */
export const createCampaignQueryParams = (platformFilter = 'all', page = 1, limit = 100) => ({
  page,
  limit,
  query: platformFilter === 'all' ? "" : platformFilter
});



export const generatePostContent = async (text: string) => {
  try {
      const systemPrompt = `You are a social media post rewriter. 

      CRITICAL RULES:
          - Output ONLY the improved post text
          - Do NOT include any introduction like "Here's" or "Certainly"
          - Do NOT include any explanation or commentary
          - Do NOT wrap the text in quotes or markdown
          - Do NOT add concluding remarks
          - Just output the raw post text that can be directly copied and posted

      Your improvements should:
          - Keep the core message
          - Make it engaging with emojis
          - Keep it concise
          - Add relevant hashtags`;

      const userMessage = `Rewrite this post:\n\n${text}`;
      
      const response = await getChatResponse(userMessage, systemPrompt);
      if(response){
         return response;
      }
  } catch (error) {
    console.error("Error generating post content:", error);
    return null;
  }
}


export const getBaseUrl = (url: string) => {
    try {
      return new URL(url).origin;
    } catch {
      return "";
    }
};