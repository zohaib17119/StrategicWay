import robiService, { newRobiServer } from './httpRobi.service';
import { AxiosResponse } from 'axios'
import requests from './http.service';


const Services = {
  GetOrganizationsEnrich(body: any): Promise<AxiosResponse> {
    return robiService.post(`/apollo/fetch-organizations`, body);
  },
  GetPeoplesEnrich(body: any): Promise<AxiosResponse> {
    return robiService.post(`/apollo/fetch-peoples`, body);
  },
  GetSingleOrganizationDetail(domain): Promise<AxiosResponse> {
    return robiService.post(`/apollo/fetch-organization-by-domain`, domain);
  },
  GetOrganizationTask({ id, query }): Promise<AxiosResponse> {
    return requests.get(`/contact/organization/${id}?${query}`);
  },
  GetOrganizationsEnrichWithPersona({ businessId, page, limit }): Promise<AxiosResponse> {
    return newRobiServer.get(`/bcs/fetch-through-persona?businessId=${businessId}&limit=${limit}&page=${page}`);
  },
};

export default Services;
