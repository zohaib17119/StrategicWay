/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from 'axios'
import requests from './http.service';
import { ServerlessSharedCultureCheck } from './httpServerless.service';

const PersonaService = {
    add(data: any,): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCultureCheck.post("/v1/bcspersona", data);
    },
    update(data: any, id: string): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCultureCheck.put(`/v1/bcspersona/${id}`, data);
    },
    delete(id: string, questionId: string): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCultureCheck.delete(`/v1/bcspersona/${id}?questionId=${questionId}`,);
    },
    getById(id: string): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedCultureCheck.get(`/v1/bcspersona/${id}`,);
    }
};

export default PersonaService;
