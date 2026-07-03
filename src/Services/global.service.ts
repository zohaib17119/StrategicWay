import { getCurrentMonthAndYear } from "src/utils/date";
import requests from "./http.service";
import { AxiosResponse } from "axios";
import { Pagination } from "src/types/api";
import { ServerlessSharedConfiguration, ServerlessCore, ServerlessSharedCultureCheck, ServerlessSharedGoals, ServerlessSharedUser, ServerlessSharedSurvey, ServerlessSharedRecruitment } from "./httpServerless.service";

type FetchBusinessGoalArgs = { [key: string]: any } | void;

const Services = {
  getPositionGoals(): Promise<AxiosResponse> {
    return requests.get("/postiongoal");
  },
  getBrandAudits(): Promise<AxiosResponse> {
    return requests.get("/brandaudit");
  },
  // Employer Brand Audit
  getEmployerBrandAudits(): Promise<AxiosResponse> {
    return ServerlessSharedCultureCheck.get("v1/employerbrandaudit");
  },
  getPossesCards(body): Promise<AxiosResponse> {
    return ServerlessSharedCultureCheck.get(`/v1/possescards${!body?.facing ? "" : `?facing=${body?.facing}`}`);
  },

  //old flow
  getInstructors(): Promise<AxiosResponse> {
    return requests.get("/instructor");
  },
  //new persmission flow
  getBusinessInstructors(): Promise<AxiosResponse> {
    return requests.get("/business-instructors");
  },
  getSynthesiaLanguages(): Promise<AxiosResponse> {
    return requests.get(`/synthesia-languages`);
  },
  getSynthesiaAvatars(): Promise<AxiosResponse> {
    return requests.get(`/synthesia-avatars`);
  },

  getBusinessGoals(data: FetchBusinessGoalArgs = {}): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get(`v1/admin/businessgoal/dropdown?facing=${data ? data?.facing : ""}`);
  },
  getRemainingBusinessGoals(): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get("v1/admin/businessgoal/remaining/dropdown");
  },
  getUserBusinessGoals(): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get("v1/user/businessgoal/dropdown");
  },
  getRemainingUserBusinessGoals(): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get("v1/user/businessgoal/remaining/dropdown");
  },
  // FETCH AI VIDEO TEMPLATES
  getVideoTemplates(): Promise<AxiosResponse> {
    return requests.get(`/synthesia-templates`);
  },

  getENPSScore(data: { dateFilter?: string }): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.get(`/surveyresponse/enps?dateFilter=${data?.dateFilter ? data?.dateFilter : getCurrentMonthAndYear()}`);
  },

  // USER SERVICES
  getUserWorkgoalGoals(): Promise<AxiosResponse> {
    return requests.get("/workgoal");
  },
  getLifeExperiences({ page = 1, limit = 10, query = '' }: Pagination): Promise<AxiosResponse> {
    return requests.get(`/life?page=${page}&limit=${limit}&${query}`);
  },
  saveLifeExperiences(data): Promise<AxiosResponse> {
    return requests.post("/life", data);
  },
  getCultureGroups({ page = 1, limit = 10, query = '' }: Pagination): Promise<AxiosResponse> {
    return requests.get(`/cultur?page=${page}&limit=${limit}&${query}`);
  },
  getSkills({ page = 1, limit = 10, query = '' }: Pagination): Promise<AxiosResponse> {
    return requests.get(`/skills?page=${page}&limit=${limit}&${query}`);
  },
  saveSkills(data): Promise<AxiosResponse> {
    return requests.post("/skills", data);
  },
  getDepartments(): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get("v1/department");
  },
  saveDepartments(data): Promise<AxiosResponse> {
    return ServerlessSharedGoals.post("v1/department", data);
  },
  getSalaryFrequency(): Promise<AxiosResponse> {
    return requests.get("/recruitment/salary-frequency");
  },
  saveSalaryFrequency(data): Promise<AxiosResponse> {
    return requests.post("/recruitment/salary-frequency", data);
  },
  getJobTypeFrequency(): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get("/recruitment/job-type");
  },
  saveJobTypeFrequency(data): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.post("/recruitment/job-type", data);
  },
  getOpenJob(): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get("/recruitment/job/open");
  },
  getApplicantAgainstOpenJob(jobId): Promise<AxiosResponse> {
    return ServerlessSharedRecruitment.get(`/recruitment/job-application/job/${jobId}/applicants`)
  },

  createBusinessGoal(data): Promise<AxiosResponse> {
    return ServerlessSharedGoals.post("v1/admin/businessgoal", data);
  },


  updateConfigMetaById(id: string, data: any): Promise<AxiosResponse> {
    return ServerlessSharedUser.put(`/v1/configuration/${id}`, data);
  },

  addConfigMeta(data: any): Promise<AxiosResponse> {
    return ServerlessSharedUser.post(`/v1/configuration`, data);
  },

  getAllConfigMeta(): Promise<AxiosResponse> {
    return ServerlessSharedUser.get(`/v1/configuration`);
  },

  getAllConfigForGuest(): Promise<AxiosResponse> {
    return ServerlessCore.get(`/guest`);
  },
};

export default Services;

