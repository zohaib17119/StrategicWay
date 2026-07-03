/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from 'axios'
import requests from './http.service';
import robiService from './httpRobi.service';

const CareerPathService = {
    getAllAiRecommendation(body: any): Promise<AxiosResponse<any, any>> {
        return robiService.post(`/robi/career-path`, body);
    },
    getAllChangeCareerPathAiRecommendation(body: any): Promise<AxiosResponse<any, any>> {
        return robiService.post(`/robi/usertask-description`, body);
    },
    addCareerJobLevels(body: any): Promise<AxiosResponse<any, any>> {
        return requests.post(`/careerpath`, body);
    },
    getCareerJobLevels(): Promise<AxiosResponse<any, any>> {
        return requests.get(`/careerpath/user`);
    },
    getAllAiTask(body: any): Promise<AxiosResponse<any, any>> {
        return robiService.post(`/robi/task-description`, body);
    },
    updateCareer(data: any, id: string): Promise<AxiosResponse<any, any>> {
        return requests.put(`/careerpath/career/${id}`, data);
    },
};

export default CareerPathService;
