/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from 'axios'
import requests from './http.service';

const sportsRecruitmentService = {
    getAllDashboardCounts () : Promise<AxiosResponse<any,any>>{
        return requests.get('/sports-position/dashboard');
    },
    getRecruitmentSportsDarft (sportsName: string,query: string) : Promise<AxiosResponse<any,any>>{
        return requests.get(`/sports-player/${sportsName}/get-players-for-drafts?${query?? ''}`);
    },
    getRecruitmentSportsTopThreeDarft (sportsName: string) : Promise<AxiosResponse<any,any>>{
        return requests.get(`/sports-player/${sportsName}/get-top-players-for-drafts`);
    },
    getRecruitmentSportsFreeAgents (sportsName: string,query: string) : Promise<AxiosResponse<any,any>>{
        return requests.get(`/sports-player/${sportsName}/get-players-for-free-agent?${query?? ''}`);
    },
    getRecruitmentSportsTopThreeFreeAgents (sportsName: string) : Promise<AxiosResponse<any,any>>{
        return requests.get(`/sports-player/${sportsName}/get-top-players-for-free-agent`);
    },
    getRecruitmentSportsScouting (sportsName: string,query: string) : Promise<AxiosResponse<any,any>>{
        return requests.get(`/sports-player/${sportsName}/get-players-for-scouting-report?${query?? ''}`);
    },
    getRecruitmentSportsTeamNeeds (query: string) : Promise<AxiosResponse<any,any>>{
        return requests.get(`/sports-position/get-all?${query?? ''}`);
    },
    getSportsPositionById (playerId: string) : Promise<AxiosResponse<any,any>>{
        return requests.get(`/sports-position/${playerId}`);
    },
    getSportsApplicantById (playerId: string) : Promise<AxiosResponse<any,any>>{
        return requests.get(`/sports-application/${playerId}`);
    },
    getSportsByPlayerIdAndApplicantId (playerId: string,applicantId: string) : Promise<AxiosResponse<any,any>>{
        return requests.get(`/sports-player/${playerId}/${applicantId}`);
    },
    addApplicantNotes (applicantId: string,body: any) : Promise<AxiosResponse<any,any>>{
        return requests.post(`/sports-application/add-note-against-applicant/${applicantId}`,body);
    },
    addSportsTeamNeeds(body: any): Promise<AxiosResponse> {
        return requests.post('/sports-position', body);
    },
    addProspect(body: any): Promise<AxiosResponse> {
        return requests.post('/sports-application/add-player-as-prospect-for-this-job', body);
    },
    addPlayerSkills(postionId:string, body: any): Promise<AxiosResponse> {
        return requests.put(`/sports-application/add-skills-rating/${postionId}`, body);
    },
    addFavPlayer(postionId:string, body: any): Promise<AxiosResponse> {
        return requests.put(`/sports-application/mark-player-as-favorite/${postionId}`, body);
    },
    updatePlayerContact(playerId:string, body: any): Promise<AxiosResponse> {
        return requests.put(`/sports-player/update/${playerId}`, body);
    },
    getSportsPositionByPositionId (positionId: string) : Promise<AxiosResponse<any,any>>{
        return requests.get(`/sports-position/${positionId}`);
    },
    getProspects (positionId: string) : Promise<AxiosResponse<any,any>>{
        return requests.get(`/sports-application/${positionId}/applicants`);
    },
    searchProspectsToAdd (sportsName: string,body: any) : Promise<AxiosResponse<any,any>>{
        return requests.post(`/sports-player/search-player-for-prospect/${sportsName}`,body);
    },

    // sports interview starts interview
    joinScheduleInterviewMeeting(id: any): Promise<AxiosResponse> {
        return requests.get(`/sports-interview/joinInterviewCall/${id}`);
    }, 
    joinScheduleInterviewAsGuestMeeting(id: any): Promise<AxiosResponse> {
        return requests.get(`/sports-interview/open/joinInterviewCall/${id}`);
    },
    getOpenScheduleInterviewDetail(id: any): Promise<AxiosResponse> {
        return requests.get(`/sports-interview/open/${id}`);
    },
    postSportsScheduleInterview(payload: any): Promise<AxiosResponse> {
        return requests.post("/sports-interview", payload);
      },
      updateSportsScheduledInterview(data: any): Promise<AxiosResponse> {
        return requests.put("/sports-interview", data);
      },
      deleteSportsScheduledInterview(id: any): Promise<AxiosResponse> {
        return requests.delete(`/sports-interview/delete?id=${id}`);
      },
      getSportsScheduleInterview(startDate: any, endDate: any): Promise<AxiosResponse> {
        return requests.get(
          `/sports-interview?startDate=${startDate}&endDate=${endDate}`
        );
      },
      getSportsScheduleInterviewDetail(id: any): Promise<AxiosResponse> {
        return requests.get(`/sports-interview/${id}`);
      },
};

export default sportsRecruitmentService;