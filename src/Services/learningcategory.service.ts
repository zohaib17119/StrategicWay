import requests from './http.service';
import { ServerlessSharedLearning } from './httpServerless.service';
import { AxiosResponse } from 'axios';

const Services = {
  getAll(): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get('/learningcategory');
  },
  getAllWithSuperAdmin(): Promise<AxiosResponse> {
    return requests.get('/learningcategory/with-super-admin');
  },
  getAllWithCourses(): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get('/learningcategory/courses');
  },
  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedLearning.get(`/learningcategory/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearning.post('/learningcategory', body);
  },
  update(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedLearning.put(`/learningcategory/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedLearning.delete(`/learningcategory/${id}`);
  },
};

export default Services;
