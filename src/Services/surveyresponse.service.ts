import { ServerlessSharedSurvey } from './httpServerless.service';
import { AxiosResponse } from 'axios'
import { Pagination } from 'src/types/api'

const Services = {
  getAll({ page, limit, query }: Pagination): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.get(`/surveyresponse?page=${page}&limit=${limit}&query=${query ?? ''}`);
  },
  getAllReports(transmissionId: string): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.get(`/surveyresponse/transmission/${transmissionId}`);
  },
  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.get(`/surveyresponse/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.post('/surveyresponse', body);
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.put(`/surveyresponse/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.delete(`/surveyresponse/${id}`);
  },
};

export default Services;
