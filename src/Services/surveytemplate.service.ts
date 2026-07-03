import { ServerlessSharedSurvey } from './httpServerless.service';
import { AxiosResponse } from 'axios'

const Services = {
  getAll(): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.get('/surveytemplate');
  },
  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.get(`/surveytemplate/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.post('/surveytemplate', body);
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.put(`/surveytemplate/${id}`, body);
  },
  updateCategory(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.put(`/surveytemplate/category/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.delete(`/surveytemplate/${id}`);
  },
};

export default Services;
