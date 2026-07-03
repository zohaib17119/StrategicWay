// ** Redux Imports
import { Dispatch } from 'redux'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import MentorshipServices from 'src/Services/mentorship.service';


// ** Types Imports
import { IApplyForMentorship, IMentorshipAPi, IMentorshipPreferences, IMentorshipRecommendationsAPi, IUpdateMentorshipReqStatus } from 'src/types/mentorship';
import { Pagination } from 'src/types/api';

interface InitialState {
    mentors: IMentorshipAPi[],
    mentees: IMentorshipAPi[],
    incomingRequests: IMentorshipAPi[],
    outgoingRequests: IMentorshipAPi[],
    incomingOffers: IMentorshipAPi[],
    outgoingOffers: IMentorshipAPi[],
    recommendations: IMentorshipRecommendationsAPi[],
    status: 'pending' | 'error' | 'success' | 'idle';
    total: number;
}


interface Redux {
    getState: any
    dispatch: Dispatch<any>
}

export const applyForMentorshipAction = createAsyncThunk(
    'mentorship/apply',
    async (data: IApplyForMentorship, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await MentorshipServices.applyForMentorship(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)

export const updateMentorshipPreferenceAction = createAsyncThunk(
    'mentorship/patchPreferrences',
    async (data: IMentorshipPreferences, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await MentorshipServices.updateMentorshipPref(data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



export const fetchIncomingMentorshipRequestAction = createAsyncThunk(
    'mentorship/incoming-requests',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await MentorshipServices.getIncomingMentorshipReqs(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const fetchOutgoingMentorshipRequestAction = createAsyncThunk(
    'mentorship/outgoing-requests',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await MentorshipServices.getOutgoingMentorshipReqs(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



export const fetchIncomingMentorshipOfferAction = createAsyncThunk(
    'mentorship/incoming-offers',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await MentorshipServices.getIncomingMentorshipOffer(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const fetchOutgoingMentorshipOfferAction = createAsyncThunk(
    'mentorship/outgoing-offers',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await MentorshipServices.getOutgoingMentorshipOffer(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const updateMentorshipReqStatusAction = createAsyncThunk(
    'mentorship/status/update',
    async ({id, data}: {id: string, data: IUpdateMentorshipReqStatus}, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await MentorshipServices.updateMentorshipStatus(id, data);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



export const fetchMentorsAction = createAsyncThunk(
    'mentorship/mentors/getAll',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await MentorshipServices.getMentors(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const fetchMenteesAction = createAsyncThunk(
    'mentorship/mentees/getAll',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await MentorshipServices.getMentees(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response.data;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)



export const fetchMentorshipRecommendationsAction = createAsyncThunk(
    'mentorship/recommendations/getAll',
    async (pagination: Pagination, { getState, dispatch }: Redux) => {
        dispatch(slice.actions.handleStatus('pending'))
        try {
            const response = await MentorshipServices.getMentorshipRecommendations(pagination);
            dispatch(slice.actions.handleStatus('success'))
            return response?.data?.data?.result;
        } catch (error: any) {
            dispatch(slice.actions.handleStatus('error'))
            return error.response.data;
        }
    }
)


export const slice = createSlice({
    name: 'mentorship',
    initialState: {
        mentors: [],
        mentees: [],
        incomingRequests: [],
        outgoingRequests: [],
        incomingOffers: [],
        outgoingOffers: [],
        recommendations: [],
        total: 0
    } as InitialState,
    reducers: {
        handleStatus: (state, action) => {
            return { ...state, status: action.payload }
        }
    },
    extraReducers: builder => {
        builder.addCase(fetchOutgoingMentorshipRequestAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.outgoingRequests = data
        }),
        builder.addCase(fetchIncomingMentorshipRequestAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.incomingRequests = data
        }),
        builder.addCase(fetchIncomingMentorshipOfferAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.incomingOffers = data
        }),
        builder.addCase(fetchOutgoingMentorshipOfferAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.outgoingOffers = data
        }),
        builder.addCase(fetchMentorsAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.mentors = data?.result || []
            state.total = data?.count || ''
        }),
        builder.addCase(fetchMenteesAction.fulfilled, (state, action) => {
            const { data } = action.payload;
            state.mentees = data?.result || []
            state.total = data?.count || ''
        }),
        builder.addCase(fetchMentorshipRecommendationsAction.fulfilled, (state, action) => {
            const data = action.payload;
            state.recommendations = data?.mentorshipRecommendations || []
            state.total = data?.count || 0
        })
        
    }

})

export default slice.reducer
