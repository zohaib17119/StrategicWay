/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from './http.service';
import { AxiosResponse } from 'axios'

const Services = {
  getAll(): Promise<AxiosResponse> {
    return requests.get('/presentation-disruption/getall');
  },
  getAllPresentations(query: string): Promise<AxiosResponse> {
    return requests.get(`/presentation-disruption/presentations?${query ?? ''}`);
  },
  makeAudioAgain(body: any): Promise<AxiosResponse> {
    return requests.post(`/presentation-disruption/regenerate/audio/presentation`, body);
  },
  getById(id: string): Promise<AxiosResponse> {
    return requests.get(`/presentation-disruption/${id}/presentation`);
  },
  getPresentationStatusById(id: string): Promise<AxiosResponse> {
    return requests.get(`/presentation-disruption/${id}/status/`);
  },
  GetPresentationVideoSlidesById(id: string): Promise<AxiosResponse> {
    return requests.get(`/presentation-disruption/${id}/video/slides/`);
  },
  add(body: any): Promise<AxiosResponse> {
    return requests.post('/presentation-disruption', body);
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return requests.put(`/presentation-disruption/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return requests.delete(`/presentation-disruption/${id}`);
  },
  getTemplateVariables(id: string): Promise<AxiosResponse> {
    return requests.get(`/presentation-disruption/template-variables/${id}`);
  },
};

export default Services;
