/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from './http.service';
import { AxiosResponse } from 'axios'

const Services = {
  getAll(): Promise<AxiosResponse> {
    return requests.get('/posts');
  },
  getById(id: string): Promise<AxiosResponse> {
    return requests.get(`/tutor-ai/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return requests.post('/tutor-ai', body);
  },
  askInitialQueryService(body: any): Promise<AxiosResponse> {
    return requests.post(`/tutor-ai/askquery`, body);
  },

  generateVisualContent(body: any): Promise<AxiosResponse> {
    return requests.post('/tutor-ai/generate-visual-content', body);
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return requests.put(`/tutor-ai/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return requests.delete(`/tutor-ai/${id}`);
  },
};

export default Services;
