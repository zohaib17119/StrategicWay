/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from 'axios'
import requests from './http.service';
import { Pagination } from 'src/types/api';
import { update } from 'lodash';
import { ServerlessSharedSequence } from './httpServerless.service';

const SequenceService = {
    getAll(query: string): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSequence.get(`/v1/sequence${query ?? ""}`,);
    },
    getById(id: string): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSequence.get(`/v1/sequence/${id}`,);
    },
    add(data: any,): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSequence.post("/v1/sequence", data);
    },
    update(data: any, id: string): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSequence.put(`/v1/sequence/${id}`, data);
    },
    delete(id: string,): Promise<AxiosResponse<any, any>> {
        return ServerlessSharedSequence.delete(`/v1/sequence/${id}`,);
    },
};

export default SequenceService;
