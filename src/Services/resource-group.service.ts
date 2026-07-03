import { AxiosResponse } from "axios";
import { ServerlessSharedCommunity } from "./httpServerless.service";


const ResourceGroupServices = {
    getResourceGroups(): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.get("/resource-group");
    },
    joinGroup(id: string): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.get(`/resource-group/join/${id}`);
    },
    createGroup(body: any): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.post("/resource-group", { ...body });
    },
    getGroup(id: string): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.get(`/resource-group/${id}`);
    },
    leaveGroup(id: string): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.get(`/resource-group/leave/${id}`);
    },
    suggestions(): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.get(`/resource-group/suggestions`);
    },
    getFeed(id: string): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.get(`/resource-group/feed/${id}`);
    },
    getEvents(id: string): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.get(`/resource-group/events/${id}`);
    },
    inviteMembers(data: any, id: string): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.put(`/resource-group/${id}`, data);
    },
    removeMembers(data: any, id: string): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.put(`/resource-group/${id}`, data);
    },
    blockMembers(data: any, id: string): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.put(`/resource-group/${id}`, data);
    },
    deleteGroup(id: string): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.delete(`/resource-group/${id}`);
    },
    updateGroup(id: string, data: any): Promise<AxiosResponse> {
        return ServerlessSharedCommunity.put(`/resource-group/${id}`, data);
    }
}
export default ResourceGroupServices
