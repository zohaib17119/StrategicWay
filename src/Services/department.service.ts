import requests from './http.service';
import { AxiosResponse } from 'axios'
import { IDepartment } from 'src/types/department';
import { ServerlessSharedGoals, ServerlessUser } from './httpServerless.service';


const DepartmentServices = {
  getAll(): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get('v1/department');
  },
  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get(`v1/department/${id}`);
  },
  add(body: IDepartment): Promise<AxiosResponse> {
    return ServerlessSharedGoals.post('v1/department', body);
  },
  update(id: string, body: IDepartment): Promise<AxiosResponse> {
    return ServerlessSharedGoals.put(`v1/department/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedGoals.delete(`v1/department/${id}`);
  },

  getUserByDeptId(id: string): Promise<AxiosResponse> {
    return ServerlessUser.get(`v1/user-profile/getByDepartment/${id}`);
  },

  getDeletedDepartments(): Promise<AxiosResponse> {
    return ServerlessSharedGoals.get('v1/department/deleted');
  },

  restore(data: string[]): Promise<AxiosResponse> {
    return ServerlessSharedGoals.patch(`v1/department/restore`, { departmentIds: data });
  },

};

export default DepartmentServices;
