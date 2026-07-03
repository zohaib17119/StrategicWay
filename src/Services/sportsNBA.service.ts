/* eslint-disable @typescript-eslint/no-explicit-any */
import { getUpComingMatches, getTeamStats, getTeamStanding } from 'src/constants/dummydata/sportsNBA';
import requests from './http.service';
import { AxiosResponse } from 'axios'


const Services = {
  getAll(): Promise<AxiosResponse> {
    return requests.get('/posts');
  },
  getUpComingMatches(): Promise<AxiosResponse> {
    return getUpComingMatches();
  },
  getTeamStats(): Promise<AxiosResponse> {
    return getTeamStats();
  },
  getTeamStanding(): Promise<AxiosResponse> {
    return getTeamStanding();
  },

  getById(id: string): Promise<AxiosResponse> {
    return requests.get(`/example/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return requests.post('/example', body);
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return requests.put(`/example/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return requests.delete(`/example/${id}`);
  },
};

export default Services;
