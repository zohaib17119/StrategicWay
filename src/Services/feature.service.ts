/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from './http.service';
import { AxiosResponse } from 'axios'
import { ServerlessCore } from './httpServerless.service';

const Services = {
  getAll(): Promise<AxiosResponse> {
    return requests.get('/feature');
  },
  getAllByBusiness(): Promise<AxiosResponse> {
    return ServerlessCore.get('features/by/business');
  },
  getById(id: string): Promise<AxiosResponse> {
    return requests.get(`/feature/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return requests.post('/feature', body);
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return requests.put(`/feature/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return requests.delete(`/feature/${id}`);
  },
};

export default Services;
