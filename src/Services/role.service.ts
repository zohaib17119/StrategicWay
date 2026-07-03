/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from './http.service';
import { AxiosResponse } from 'axios'
import { ServerlessSharedUser } from './httpServerless.service';

const Services = {
  getAll(): Promise<AxiosResponse> {
    return ServerlessSharedUser.get(`v1/roles`);
  },
  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedUser.get(`v1/roles/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return ServerlessSharedUser.post(`v1/roles`, body);
  },
  update(id: string, body: any): Promise<any> {
    return ServerlessSharedUser.put(`v1/roles/update/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedUser.delete(`v1/roles/${id}`);
  },

  getAllgetRolesByBusinessId(id: string): Promise<AxiosResponse> {
    return ServerlessSharedUser.get(`v1/roles/getByBusinessId/${id}`);
  },
};

export default Services;
