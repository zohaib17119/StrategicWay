/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from "./http.service";
import { AxiosResponse } from "axios";
import { ServerlessSharedRecruitment } from "./httpServerless.service";


const Services = {
  countForDashBoardRegardingJobStatus(): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get("recruitment/job/dashboard");
  },
  postJobSkills(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.post("/recruitment/skill", payload);
  },
  postJobs(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.post("/recruitment/job", payload);
  },
  jobDetail(jobId: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/job/${jobId}`);
  },
  deleteJob(id: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.delete(`/recruitment/job/delete/?id=${id}`);
  },
  editJob(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.put(`/recruitment/job/update`, payload);
  },
  postJobApplication(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.post("/recruitment/job-application", payload);
  },
  editJobApplication(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.put("/recruitment/job-application/update", payload);
  },
  deleteJobApplication(params: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.delete(`/recruitment/job-application/delete/?id=${params?.id}&jobId=${params?.jobId}`);
  },
  postScheduleInterview(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.post("/recruitment/interview", payload);
  },
  updateScheduledInterview(data: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.put("/recruitment/interview/", data);
  },
  deleteScheduledInterview(id: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.delete(`/recruitment/interview/delete?id=${id}`);
  },
  getScheduleInterview(startDate: any, endDate: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/interview?startDate=${startDate}&endDate=${endDate}`);
  },
  getScheduleInterviewDetail(id: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/interview/${id}`);
  },
  getOpenScheduleInterviewDetail(id: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/interview/open/${id}`);
  },
  joinScheduleInterviewMeeting(id: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/interview/joinInterviewCall/${id}`);
  },
  joinScheduleInterviewAsGuestMeeting(id: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/interview/open/joinInterviewCall/${id}`);
  },
  postOfferLetter(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.post("/recruitment/offer-letter", payload);
  },
  editOfferLetter(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.put("/recruitment/offer-letter/update", payload);
  },
  deleteOfferLetter(id: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.delete(`/recruitment/offer-letter/delete?id=${id}`);
  },
  getOfferLetters(page: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/offer-letter?page=${page}&10`);
  },
  getOfferLetterDetail(offerLetterId: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/offer-letter/${offerLetterId}`);
  },
  getJobApplicants(page: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/job-application/job/applicants?page=${page}&limit=10`);
  },
  getJobApplicantsByStatus(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/job-application/job/applicants/byStatus?page=${payload?.currentPage}&limit=10`, { params: payload?.data });
  },
  getApplicantsByJobWithPagination(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/job-application/job/applicantsByJobId/${payload?.jobId}/?page=${payload?.currentPage}&limit=10`);
  },
  getApplicantsDetail(id: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/job-application/${id}`);
  },
  getApplicantAgainstJob(jobId): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/job-application/job/${jobId}/applicants`);
  },
  getOpenJobSkills(): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get("/recruitment/skill");
  },
  getOpenJobs(page: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/job/get-all?page=${page}&limit=10`);
  },
  changeCurrentJobStatus(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.post(`/recruitment/job/update-status`, payload);
  },
  getOpenJobAssociatedWithUrl(jobUrl: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/job/open/${jobUrl}`);
  },
  searchJobs(payload: any, page = 1, limit = 10): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.post(`/recruitment/job/search?page=${page}&limit=${limit}`, payload);
  },
  syncJobs(): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get("/recruitment/job/sync");
  },
  searchJobApplications(payload: any, page = 1, limit = 10): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.post(`/recruitment/job-application/search?page=${page}&limit=${limit}`, payload);
  },
  syncJobApplications(): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get("/recruitment/job-application/sync");
  },
  postJobApplicationOpenForPublic(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.post("/recruitment/job-application/public", payload);
  },
  postAddRating(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.post("/recruitment/interview/add-rating", payload);
  },
  // Sport Recruitmrnt Interview
  joinSportsScheduleInterviewMeeting(id: any): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/sports-interview/joinInterviewCall/${id}`);
  },
};

export default Services;
