import requests from './http.service';
import { AxiosResponse } from 'axios';

const TranscriptService = {
  getById(id: string): Promise<AxiosResponse<{ data: any }>> {
    return requests.get(`/transcript/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return requests.post('/transcript', body);
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return requests.post(`/transcript/update`, { id, ...body });
  }
};

export default TranscriptService;
