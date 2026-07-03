import requests from './http.service';
import { AxiosResponse } from 'axios'
import { ServerlessSharedCultureCheck } from './httpServerless.service';

const CategoryServices = {
  getAll(body): Promise<AxiosResponse> {
    const facing = body?.facing ?? "EMPLOYEE";
    return ServerlessSharedCultureCheck.get("/v1/categories", { params: { facing } });
  },
  getById(user: string, business: string, facing: string): Promise<AxiosResponse> {
    return ServerlessSharedCultureCheck.get("/v1/categories/survey", {
      params: { userId: user, businessId: business, facing },
    });
  },
  getAllUser(): Promise<AxiosResponse> {
    return ServerlessSharedCultureCheck.get('/v1/categories/user');
  },
  saveCultureStrategy(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCultureCheck.post('/v1/bcsanswer/bulk', body);
  },
  saveUserCultureStrategy(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCultureCheck.post('/v1/bcsanswer/bulk-user', body);
  },

};

export default CategoryServices;
