// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { toast } from 'react-toastify';
import { Pagination } from 'src/types/api';
import SocialStrategyService from 'src/Services/socialStrategy.service';
import { IchannelStrategy, IpostFacebookAccountData, IpostInstagramAccountData, SocialAccountConnection } from 'src/types/socialStrategy';

interface InitialState {
    socialCampagins: [],
    socialCampagin: {},
    campaignPostAiVideo: {},
    post:{}
    performanceGoals: {},
    socialAccountConnections: SocialAccountConnection[],
    socialStrategyInsights: any,
    total: number,
    performanceGoalCount: number,
    status: 'pending' | 'error' | 'success' | 'idle';
    updateStatus: 'pending' | 'error' | 'success' | 'idle';
    performanceGoalsStatus: 'pending' | 'error' | 'success' | 'idle';
}

interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

export const getAllSocialStrategyCampaignAction = createAsyncThunk('socialStrategy/fetchAll', async ({ pagination, userId, businessId }: { pagination: Pagination, userId?: string, businessId?: string }, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SocialStrategyService.getAllSocialStrategyCampaign({
            page: pagination.page,
            limit: pagination.limit,
            query: pagination.query,
            userId,
            businessId
        });
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const postSocialStrategyCampaignAction = createAsyncThunk('/social-strategy-campaign', async (body: any, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SocialStrategyService.postSocialStrategyCampaign(body);
        console.log("response ", response)
        dispatch(slice.actions.handleStatus('success'))
        return response?.data
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const getSocialStrategyCampaignDetailAction = createAsyncThunk('socialStrategy/fetchbyid', async (campaignId: string, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SocialStrategyService.getOneSocialStrategyCampaign(campaignId);
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})
export const updateSocialCampaignStatusAction = createAsyncThunk('socialStrategy/activate', async (payload: { campaignId: string, businessId: string }, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SocialStrategyService.activateCampaign({ campaignId: payload.campaignId, businessId: payload.businessId });
        dispatch(slice.actions.handleStatus('success'))
        toast.success(response.data.message)
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})
export const updateSocialCampaignDetailAction = createAsyncThunk('socialStrategy/update', async (payload: { id: string, body: any, userId?: string, businessId?: string }, { dispatch }: Redux) => {
    dispatch(slice.actions.handleUpdateStatus('pending'))
    try {
        const response = await SocialStrategyService.updateCampaign({
            id: payload.id,
            body: payload.body,
            userId: payload.userId,
            businessId: payload.businessId
        });
        dispatch(slice.actions.handleUpdateStatus('success'))
        toast.success(response.data.message)
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleUpdateStatus('error'))
        return error.response.data;
    }
})
export const getSocialStrategyCampaignPostDetailAction = createAsyncThunk('socialStrategy/postDetail', async (payload:any, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SocialStrategyService.getSocialStrategyCampaignPostDetail(payload);
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const getSocialStrategyCampaignPostVideoAction = createAsyncThunk('socialStrategy/postVideo', async (videoUuid:string, { dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SocialStrategyService.getSocialStrategyCampaignPostVideo(videoUuid);
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const updateSocialStrategyCampaignPostDetailAction = createAsyncThunk(
    'socialStrategy/updatePostDetail', 
    async (payload: {
        campaignId: string;
        postId: string;
        type: string;
        businessId: string;
        body: any;
        campaignType?: string;
    }, { dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await SocialStrategyService.updateSocialStrategyCampaignPostDetail(payload);
            dispatch(slice.actions.handleStatus('success'))
            return response?.data;
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)
export const deleteSocialStrategyCampaignAction = createAsyncThunk('socialStrategy/delete', async (payload: { id: string, businessId: string }, { dispatch }) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
        const response = await SocialStrategyService.delete({ id: payload.id, businessId: payload.businessId });
        dispatch(slice.actions.handleStatus('success'));
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Failed to disconnect account");
        dispatch(slice.actions.handleStatus('error'));
        throw error;
    }
}
);
//getAll PerformanceGoals
export const getAllPerformanceGoalsAction = createAsyncThunk('performanceGoal/fetchAll', async (pagination: Pagination, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleGetPerformanceGoalsStatus('pending'));
    try {
        const response = await SocialStrategyService.getAllPerformanceGoals(pagination);
        dispatch(slice.actions.handleGetPerformanceGoalsStatus('success'));
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!");
        dispatch(slice.actions.handleGetPerformanceGoalsStatus('error'));
        return error.response.data;
    }
});

//patch the channel strategy
export const updateChannelStrategyAction = createAsyncThunk('socialStrategy/updateChannelStrategy', async (body: IchannelStrategy, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SocialStrategyService.updateChannelStrategy(body);
        dispatch(slice.actions.handleStatus('success'))
        if (response?.data?.success === false) {
            toast.error("Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }  
        else {
            toast.success(response.data.message)
            return response?.data;
        }
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
});


export const fetchConnectedSocialAccountsAction = createAsyncThunk('socialStrategyAccountConnectivity/social-auth', async (payload: { userId?: string, businessId?: string }, { dispatch }) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SocialStrategyService.fetchConnectedSocialAccounts({
            userId: payload.userId,
            businessId: payload.businessId
        });
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})

export const disconnectSocialAccountAction = createAsyncThunk('socialStrategyAccountConnectivity/disconnect', async (platform: string, { dispatch }) => {
    dispatch(slice.actions.handleStatus('pending'));
    try {
        const response = await SocialStrategyService.disconnectSocialAccount(platform);
        dispatch(slice.actions.handleStatus('success'));
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Failed to disconnect account");
        dispatch(slice.actions.handleStatus('error'));
        throw error;
    }
}
);

export const postFacebookAccountDetailsAction = createAsyncThunk('/social-auth/save-page', async (body: IpostFacebookAccountData, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SocialStrategyService.postFacebookAccountDetails(body);
        dispatch(slice.actions.handleStatus('success'))
        if (response?.data?.success === false) {
            toast.error("Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
        else {
            return response?.data;
        }
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
});

export const postInstagramAccountDetailsAction = createAsyncThunk('/social-auth/save-account', async (body: IpostInstagramAccountData, { getState, dispatch }: Redux) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SocialStrategyService.postInstagramAccountDetails(body);
        dispatch(slice.actions.handleStatus('success'))
        if (response?.data?.success === false) {
            toast.error("Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
        }
        else {
            return response?.data;
        }
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
});



export const postToLinkedinAction = createAsyncThunk(
    '/social-auth/post/linkedin',
    async (body: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await SocialStrategyService.postToLinkedin(body);
            dispatch(slice.actions.handleStatus('success'))
            if (response?.data?.success === false) {
                toast.error("Something went wrong!")
                dispatch(slice.actions.handleStatus('error'))
            }
            else {
                return response?.data;
            }
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    });



export const postToTiktokinAction = createAsyncThunk(
    '/social-auth/post/tiktok',
    async (body: any, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await SocialStrategyService.postToTiktok(body);
            dispatch(slice.actions.handleStatus('success'))
            if (response?.data?.success === false) {
                toast.error("Something went wrong!")
                dispatch(slice.actions.handleStatus('error'))
            }
            else {
                return response?.data;
            }
        } catch (error: any) {
            toast.error(error.response.data.message || "Something went wrong!")
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    });



export const fetchSocialInsightsAction = createAsyncThunk('social-auth/insights', async (_, { dispatch }) => {
    dispatch(slice.actions.handleStatus('pending'))
    try {
        const response = await SocialStrategyService.fetchSocialInsights();
        dispatch(slice.actions.handleStatus('success'))
        return response?.data;
    } catch (error: any) {
        toast.error(error.response.data.message || "Something went wrong!")
        dispatch(slice.actions.handleStatus('error'))
        return error.response.data;
    }
})



export const slice = createSlice({
    name: 'careerPath',
    initialState: {
        status: "idle",
        updateStatus: "idle",
        performanceGoalsStatus: "idle",
        socialCampagins: [],
        socialAccountConnections: [],
        socialCampagin: {},
        campaignPostAiVideo: {},
        performanceGoals: {},
        post:{},
        socialStrategyInsights: {},
        total: 0,
        performanceGoalCount: 0,
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        },
        handleUpdateStatus: (state, action) => {
            return { ...state, updateStatus: action.payload }
        },
        //handle getting all performance goals and store in the state
        handleGetPerformanceGoalsStatus: (state, action) => {
            return { ...state, performanceGoalsStatus: action.payload }
        }
    },
    extraReducers: builder => {
        builder.addCase(getAllSocialStrategyCampaignAction.fulfilled, (state, action) => {
            const { data: { data, count } } = action.payload
            state.socialCampagins = data || [];
            state.total = count || 0;
        });
        builder.addCase(getSocialStrategyCampaignDetailAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.socialCampagin = data || {};
        });
          builder.addCase(getSocialStrategyCampaignPostDetailAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.post = data || {};
        });
        //store all performance goals in the state
        builder.addCase(getAllPerformanceGoalsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.performanceGoals = data || {};
            state.performanceGoalCount = data.count || 0;
        });
        builder.addCase(fetchConnectedSocialAccountsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.socialAccountConnections = data || {};
        });
        builder.addCase(getSocialStrategyCampaignPostVideoAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.campaignPostAiVideo = data || {};
        });
        builder.addCase(fetchSocialInsightsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.socialStrategyInsights = data || {};
        });

    }

})

export default slice.reducer