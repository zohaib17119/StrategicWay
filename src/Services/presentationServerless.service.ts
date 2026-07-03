import { AxiosResponse } from 'axios';
import { ServerlessPresentation } from './httpServerless.service';

const ServerlessPresentationService = {
  getPresentations(params?: {
    page?: number;
    limit?: number;
    search?: string;
    sort?: string;
  }): Promise<AxiosResponse> {
    return ServerlessPresentation.get('/presentation', { params });
  },

  getPresentationById(id: string): Promise<AxiosResponse> {
    return ServerlessPresentation.get(`/presentation/${id}`);
  },

  getPresentationStatus(id: string): Promise<AxiosResponse> {
    return ServerlessPresentation.get(`/presentation/${id}/status`);
  },

  getPresentationSlides(id: string): Promise<AxiosResponse> {
    return ServerlessPresentation.get(`/presentation/${id}/slides`);
  },

  createFinancialPulse(body: any): Promise<AxiosResponse> {
    return ServerlessPresentation.post('/presentation/financial-pulse', body);
  },

  retryPresentation(id: string): Promise<AxiosResponse> {
    return ServerlessPresentation.post(`/presentation/${id}/retry`);
  },
};

export default ServerlessPresentationService;
