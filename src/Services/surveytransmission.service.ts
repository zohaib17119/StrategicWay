import { ServerlessSharedSurvey } from './httpServerless.service';
import { AxiosResponse } from 'axios'
import { MonthFilter } from 'src/types/api';

const Services = {
  getAll(): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.get('/surveytransmission');
  },
  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.get(`/surveytransmission/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.post('/surveytransmission', body);
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.put(`/surveytransmission/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.delete(`/surveytransmission/${id}`);
  },
  archive(id: string, status: boolean): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.put(`/surveytransmission/archive/${id}`, { status });
  },

  getSurveyStats(date: MonthFilter): Promise<AxiosResponse> {
    return ServerlessSharedSurvey.get(`/surveytransmission/graph?month=${date.month}`);
  },
};

export default Services;
