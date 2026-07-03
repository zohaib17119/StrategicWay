/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from 'axios'
import { ServerlessSharedSites } from './httpServerless.service';

const Services = {
  getAll(): Promise<AxiosResponse> {
    return ServerlessSharedSites.get('/posts');
  },
  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedSites.get(`/career-site/builder/${id}`);
  },
  getAllSite(): Promise<AxiosResponse> {
    return ServerlessSharedSites.get(`/career-site/builder/get-all-sites`);
  },
  getAllCareerSiteTemplate(): Promise<AxiosResponse> {
    return ServerlessSharedSites.get(`/career-site/builder`);
  },
  getAccountDetails(): Promise<AxiosResponse> {
    return ServerlessSharedSites.get(`/career-site/builder/getAccount`);
  },
  getCareerSitePermissionDetails(): Promise<AxiosResponse> {
    return ServerlessSharedSites.get(`/career-site/builder/get-all-permission`);
  },
  getCareerSiteApplicationsDetails(): Promise<AxiosResponse> {
    return ServerlessSharedSites.get(`/career-site/builder/site-data-collect`);
  },
  add(body: any): Promise<AxiosResponse> {
    return ServerlessSharedSites.post('/career-site/builder/add-new-site', body);
  },
  getSSOLink(body: any): Promise<AxiosResponse> {
    return ServerlessSharedSites.post('/career-site/builder/getssolink', body);
  },
  addPermission(body: any): Promise<AxiosResponse> {
    return ServerlessSharedSites.post('/career-site/builder/permission/request', body);
  },
  acceptPermission(body: any): Promise<AxiosResponse> {
    return ServerlessSharedSites.post('/career-site/builder/permission/accept', body);
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedSites.put(`/career-site/builder/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedSites.delete(`/career-site/builder/${id}`);
  },
};

export default Services;
