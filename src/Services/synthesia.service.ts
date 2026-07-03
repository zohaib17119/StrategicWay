/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { AxiosResponse } from 'axios'
const baseURL = "https://api.synthesia.io/v2"

const config = {
    headers: {
        Authorization: import.meta.env.VITE_SYNTHESIA_API_KEY
    }
}

const Services = {
    getAllVideos(): Promise<AxiosResponse> {
        return axios.get(`${baseURL}/videos`, config);
    },
    getVideoById(id: string): Promise<AxiosResponse> {
        return axios.get(`${baseURL}/videos/${id}`, config);
    },
    createVideo(body: any): Promise<AxiosResponse> {
        return axios.post(`${baseURL}/videos`, body, config);
    },
    deleteVideo(id: string): Promise<AxiosResponse> {
        return axios.delete(`${baseURL}/videos/${id}`, config);
    },
    updateVideo(id: string, body: any): Promise<AxiosResponse> {
        return axios.patch(`${baseURL}/videos/${id}`, body, config);
    },
    createVideoWithTemplate(body: any): Promise<AxiosResponse> {
        return axios.post(`${baseURL}/videos/fromTemplate`, body, config);
    },
    getBlobFromUrl(url: string): Promise<AxiosResponse> {
        return axios.get(url, { responseType: 'blob', });
    },
    
};

export default Services;
