/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from './http.service';
import { AxiosResponse } from 'axios'

const Services = {
  getAll(): Promise<AxiosResponse> {
    return requests.get('/message');
  },
  getById(id: string): Promise<AxiosResponse> {
    return requests.get(`/message/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return requests.post('/message', body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return requests.delete(`/message/${id}`);
  },

  addReply(id:string, body: any): Promise<AxiosResponse> {
    return requests.patch(`/message/reply/${id}`, body);
  },

  addReplyLike(id:string, body: any): Promise<AxiosResponse> {
    return requests.patch(`/message/like/${id}`, body);
  },

};

export default Services;
