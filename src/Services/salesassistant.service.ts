import requests from './http.service';
import { AxiosResponse } from 'axios'
import { Pagination } from 'src/types/api'
import { ICallDetail } from 'src/types/salesAssistant'

const SalesAssistantService = {
  getAll({ page, limit, query }: Pagination): Promise<AxiosResponse<{ data: ICallDetail[] }>> {
    return requests.get(`/sales-assistant?page=${page}&limit=${limit}&${query}`);
  },
  getById(salesAssistantId: string): Promise<AxiosResponse<{ data: ICallDetail }>> {
    return requests.get(`/sales-assistant/${salesAssistantId}`);
  },
  create(body: any): Promise<AxiosResponse<{ data: ICallDetail }>> {
    return requests.post('/sales-assistant', body);
  },
  update(salesAssistantId: string, body: any): Promise<AxiosResponse<{ data: ICallDetail }>> {
    return requests.post(`/sales-assistant/update`, { salesAssistantId, ...body });
  }
};

export default SalesAssistantService;
