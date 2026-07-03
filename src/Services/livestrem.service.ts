/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from './http.service';
import { AxiosResponse } from 'axios'
import { IBrandAssets } from 'src/types/workspace'

const Services = {
    getAll(): Promise<AxiosResponse> {
        return requests.get('/live-streaming');
    },
    add(body: any): Promise<AxiosResponse> {
        return requests.post('/live-streaming', body);
    },
    join(body: { roomId: string }): Promise<AxiosResponse> {
        return requests.post('/live-streaming/join', body);
    },
    end(body: { hmsroomId: string, status: string }): Promise<AxiosResponse> {
        return requests.post('/live-streaming/end', body);
    },
    update(body: any): Promise<AxiosResponse> {
        return requests.put(`/workspace/${body._id}`, body);
    },

    // FOLDER API
    createFolder(body: any): Promise<AxiosResponse> {
        return requests.post('/workspacefolder', body);
    },

    favouriteFolder(body: any): Promise<AxiosResponse> {
        return requests.post(`/workspacefolder/favorite`, body);
    },

    updateFolder(id: string, body: any): Promise<AxiosResponse> {
        return requests.put(`/workspacefolder/${id}`, body);
    },

    deleteFolder(id: string): Promise<AxiosResponse> {
        return requests.delete(`/workspacefolder/${id}`);
    },

    // FILE API
    uploadFile(workspace_name: string, workspace_id: string, folder_name: string, file: any): Promise<AxiosResponse> {
        return requests.post(`/file/workspace-uploadToS3?destination=test-${workspace_id}/name`, file);
    },

    addFileData(body: any): Promise<AxiosResponse> {
        return requests.post(`/workspacefile`, body);
    },

    getFileById(id: string): Promise<AxiosResponse> {
        return requests.get(`/workspacefile/${id}`);
    },

    deleteFileById(id: string): Promise<AxiosResponse> {
        return requests.delete(`/workspacefile/${id}`);
    },

    updateFileById(id: string, body: { name: string }): Promise<AxiosResponse> {
        return requests.put(`/workspacefile/${id}`, body);
    },

    // ** Favourite File 
    favouriteFile(id: string): Promise<AxiosResponse> {
        return requests.put(`/workspacefile/expression/${id}`);
    },

    // POLLS APIS 
    addPoll(body: any): Promise<AxiosResponse> {
        return requests.post(`/polls`, body);
    },

    getAllPolls(): Promise<AxiosResponse> {
        return requests.get(`/polls`);
    },
    updatePollAnsCount(id: string, body: any): Promise<AxiosResponse> {
        return requests.patch(`/polls/option/${id}`, body);
    },

    // BRAND ASSETS 
    getBrandAssets(): Promise<AxiosResponse> {
        return requests.get('/assets');
    },
    addBrandAssets(body: IBrandAssets): Promise<AxiosResponse> {
        return requests.post('/assets', body);
    },


    // // //  FILE COMMENTS WORKSPACE 

    // // get file comments by file id 
    getFileComments(id: string): Promise<AxiosResponse> {
        return requests.get(`/workspaceannotation/file/${id}`);
    },

    // // add comments by documents id
    addComment(body: any): Promise<AxiosResponse> {
        return requests.post(`/workspaceannotation`, body);
    },

    deleteComment(id: string, body: any): Promise<AxiosResponse> {
        return requests.delete(`/workspaceannotation/${id}`, body);
    },

    updateAnnotationComment(id: string, body: any): Promise<AxiosResponse> {
        return requests.put(`/workspaceannotation/${id}`, body);
    },

    addCommentReply(id: string, body: any): Promise<AxiosResponse> {
        return requests.put(`/workspaceannotation/reply/${id}`, body);
    },

    deleteCommentReply(id: string, body: any): Promise<AxiosResponse> {
        return requests.delete(`/workspaceannotation/reply/${id}`, body);
    },

    addCommentLike(id: string, body: any): Promise<AxiosResponse> {
        return requests.put(`/workspaceannotation/expression/${id}`, body);
    },


    /// Workspace Agenda API
    getAgendaByWorkspaceId(id: string): Promise<AxiosResponse> {
        return requests.get(`/agenda/${id}`);
    },
    updateWorkspaceAgenda(id: string, body: any): Promise<AxiosResponse> {
        return requests.patch(`/agenda/${id}`, body);
    },

};

export default Services;
