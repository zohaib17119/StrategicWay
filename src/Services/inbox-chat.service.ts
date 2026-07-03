import { Pagination } from "src/types/api";
import requests from "./http.service";
import { AxiosResponse } from "axios";

const InboxChatServices = {
  getAllInboxChats(
    params: any,
    pagination: Pagination
  ): Promise<AxiosResponse> {
    return requests.get(
      `/chat/list?from=${params?.from}&page=${pagination?.page}&limit=${pagination?.limit}`
    );
  },
  getChatGroups(pagination: Pagination): Promise<AxiosResponse> {
    return requests.get(
      `/groupchat?page=${pagination?.page}&limit=${pagination?.limit}`
    );
  },
  getCurrentInboxChats(
    params: any,
    pagination: Pagination
  ): Promise<AxiosResponse> {
    if (params?.to)
      return requests.get(
        `/chat?to=${params?.to}&from=${params?.from}&page=${pagination?.page}&limit=${pagination?.limit}`
      );
    else
      return requests.get(
        `/chat?groupId=${params?.groupId}&from=${params?.from}&page=${pagination?.page}&limit=${pagination?.limit}`
      );
  },
  getCurrentGroupInfo(params: any): Promise<AxiosResponse> {
    return requests.get(`/groupchat/${params}`);
  },
  getMyWorkspaces(): Promise<AxiosResponse> {
    return requests.get(`/workspace/user`);
  },
  getCurrentWorkspaceGroupMembersInfo(params: any): Promise<AxiosResponse> {
    return requests.get(`/workspace/participant/${params}`);
  },
  getCurrentWorkspaceFolderInfo(params: any): Promise<AxiosResponse> {
    return requests.get(`/workspacefolder/workspace/${params}`);
  },
  getCurrentSubSpaceGroupMembersInfo(params: any): Promise<AxiosResponse> {
    return requests.get(`/groupchat/subspace-detail/${params}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return requests.post("/chat", body);
  },
  edit(body: any, id: any): Promise<AxiosResponse> {
    return requests.put(`/chat?id=${id}`, body);
  },
  toggleLike(body: any): Promise<AxiosResponse> {
    return requests.post("/chatactivity", body);
  },
  createSubspace(body: any): Promise<AxiosResponse> {
    return requests.post("/groupchat", body);
  },
  editSubspace(payload: any): Promise<AxiosResponse> {
    return requests.put(`/groupchat?id=${payload?._id}`, payload?.data);
  },
  deleteSubspace(id: any): Promise<AxiosResponse> {
    return requests.delete(`/groupchat?id=${id}`);
  },
};

export default InboxChatServices;
