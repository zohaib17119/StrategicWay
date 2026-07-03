import requests from './http.service';
import { AxiosResponse } from 'axios'

const BusinessQuestionsServices = {
  getById(id: string | string[]): Promise<AxiosResponse> {
    return requests.get(`/business-questions/${id}`);
  },
};

export default BusinessQuestionsServices;

