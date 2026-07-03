import requests from './http.service';
import { AxiosResponse } from 'axios'
import { Pagination } from 'src/types/api'
import { ServerlessSharedGoals } from './httpServerless.service';

const Services = {
  getAdminAll({ page, limit, query = '' }: Pagination): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get(`v1/admin/recommendation?page=${page}&limit=${limit}&${query}`);
  },
  getUserAll({ page, limit, query = '' }: Pagination): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get(`v1/user/recommendation?page=${page}&limit=${limit}&${query}`);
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
};

export default Services;
