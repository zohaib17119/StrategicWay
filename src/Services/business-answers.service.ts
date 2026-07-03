/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from './http.service';
import { AxiosResponse } from 'axios'

const BusinessAnswersServices = {
  getById(id: string | string[]): Promise<AxiosResponse> {
    return requests.get(`/business-answers/${id}`);
  },
  postAnswers(body:any): Promise<AxiosResponse> {
    return requests.post(`/business-answers`,body);
  },
  updateAnswers(id:string,body:any): Promise<AxiosResponse> {
    return requests.patch(`/business-answers/${id}`,body);
  },
};

export default BusinessAnswersServices;
