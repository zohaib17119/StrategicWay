/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from './http.service';
import { AxiosResponse } from 'axios'

const Services = {
  getAll(): Promise<AxiosResponse> {
    return requests.get('/survey');
  },
  getById(id: string): Promise<AxiosResponse> {
    return requests.get(`/survey/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return requests.post('/survey', body);
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return requests.put(`/survey/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return requests.delete(`/example/${id}`);
  },

  // GET SURVEY REPORT BY SURVEY ID 
  getSurveyReportById(id: string): Promise<AxiosResponse> {
    return requests.get(`/survey/survey_report/${id}`);
  },

  // USER SURVEY SERVICES 
  getAllUserSurvey(): Promise<AxiosResponse> {
    return requests.get('/survey/user');
  },
  getByIdUserSurvey(id: string): Promise<AxiosResponse> {
    return requests.get(`/survey/user/${id}`);
  },
  updateUserSurvey(id: string, body: any): Promise<AxiosResponse> {
    return requests.put(`/survey/user/${id}`, body);
  },
};

export default Services;
