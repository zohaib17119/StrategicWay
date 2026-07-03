import { ServerlessSharedSurvey } from './httpServerless.service';
import { AxiosResponse } from 'axios'

const Services = {
  getAll(): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.get('/surveycategory');
  },
  getAllWithTemplates(): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.get('/surveycategory/templates');
  },
  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.get(`/surveycategory/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.post('/surveycategory', body);
  },
  update(id: string, body: { name: string }): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.put(`/surveycategory/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.delete(`/surveycategory/${id}`);
  },
};

export default Services;
