/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from './http.service';
import { AxiosResponse } from 'axios'

const Services = {
    postBCSanswers(data: any): Promise<AxiosResponse> {
        return requests.post('/bcsanswer', data);
    },
    putBCSanswers(data: any): Promise<AxiosResponse> {
        return requests.put(`/bcsanswer/${data.answer_id}?type=${data?.type}&widget=${data?.widget}`, { answer: data.answer });
    },
    updateCareer(data: any): Promise<AxiosResponse> {
        return requests.post(`/bcsanswer/user-career`, data);
    },
};

export default Services;
