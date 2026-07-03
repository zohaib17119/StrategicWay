/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from 'axios'
import { IApplyForMentorship, IMentorshipPreferences, IUpdateMentorshipReqStatus } from 'src/types/mentorship';
import { Pagination } from 'src/types/api';
import { ServerlessSharedCommunity } from './httpServerless.service';


const MentorshipServices = {
    applyForMentorship(data: IApplyForMentorship): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.post(`/mentorship`, data);
    },

    updateMentorshipStatus(id: string, data: IUpdateMentorshipReqStatus): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.patch(`/mentorship/update-status/${id}`, data);
    },


    updateMentorshipPref(data: IMentorshipPreferences): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.patch(`/mentorship/patchPreferrences`, data);
    },

    getIncomingMentorshipReqs(pagination: Pagination): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.get(`/mentorship/incoming-requests?page=${pagination?.page}&limit=${pagination?.limit}&query=${pagination?.query}`);
    },

    getOutgoingMentorshipReqs(pagination: Pagination): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.get(`/mentorship/outgoing-requests?page=${pagination?.page}&limit=${pagination?.limit}&query=${pagination?.query}`);
    },

    getIncomingMentorshipOffer(pagination: Pagination): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.get(`/mentorship/incoming-offers?page=${pagination?.page}&limit=${pagination?.limit}&query=${pagination?.query}`);
    },

    getOutgoingMentorshipOffer(pagination: Pagination): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.get(`/mentorship/outgoing-offers?page=${pagination?.page}&limit=${pagination?.limit}&query=${pagination?.query}`);
    },

    getMentors(pagination: Pagination): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.get(`/mentorship?page=${pagination?.page}&limit=${pagination?.limit}&query=${pagination?.query}`);
    },

    getMentees(pagination: Pagination): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.get(`/mentorship/mentees?page=${pagination?.page}&limit=${pagination?.limit}&query=${pagination?.query}`);
    },


    getMentorshipRecommendations(pagination: Pagination): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCommunity.get(`/mentorship/recommendations?page=${pagination?.page}&limit=${pagination?.limit}`);
    }

};

export default MentorshipServices;
