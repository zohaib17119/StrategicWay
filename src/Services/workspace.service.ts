/* eslint-disable @typescript-eslint/no-explicit-any */
import requests from "./http.service";
import { AxiosResponse } from "axios";
import { IBrandAssets, IWorkspacePollParams, IWSChatInfo } from "src/types/workspace";
import { ServerlessSharedAssets, ServerlessSharedWorkspace } from "./httpServerless.service";

const Services = {
  getAllWorkspaces(query: string): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/workspace?${query ?? ""}`);
  },

  getAllForDropdown(): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get("v1/workspace/dropdown");
  },

  getById(id: string, params?: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/workspace/asset/${id}?sortBy=${params?.sortBy ?? ""}&searchText=${params?.searchText ?? ""}`);
  },
  getWsChatDataById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/workspace/${id}/chatData`);
  },

  getWsChatDataByWSId(id: string): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/workspace/${id}/chatData`);
  },

  add(body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.post("v1/workspace", body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.delete(`v1/workspace/${id}`);
  },
  join(body: { roomId: string; role: string }): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.post("v1/workspace/join", body);
  },
  update(body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.put(`v1/workspace/${body._id}`, body);
  },
  // FOLDER API
  createFolder(body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.post("v1/workspacefolder", body);
  },

  favouriteFolder(body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.post(`v1/workspacefolder/favorite`, body);
  },

  updateFolder(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.put(`v1/workspacefolder/${id}`, body);
  },

  deleteFolder(id: string): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.delete(`v1/workspacefolder/${id}`);
  },

  // FILE API
  uploadFile(
    workspace_name: string,
    workspace_id: string,
    folder_name: string,
    file: any
  ): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.post(
      `v1/file/workspace-uploadToS3?destination=test-${workspace_id}/name`,
      file
    );
  },

  getFilesByWorkspaceId({ id, page = 1, limit = 20, query = "" }: { id: string, page?: number, limit?: number, query: string }): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/workspacefile/workspace/${id}?page=${page}&limit=${limit}&query=${query}`);
  },

  inviteWorkspaceMembers(sessionId: string, body: { role: string, members: string[] }): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.put(`v1/workspacesession/invite/${sessionId}`, body);
  },

  changeMemberRole(sessionId: string, body: { newRole: string, memberId: string }): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.put(`v1/workspacesession/change-role/${sessionId}`, body);
  },

  addFileData(body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.post(`v1/workspacefile`, body);
  },

  addCampaignFilesToWorkspace(body: {
    socialStrategyCampaignId: string;
    files: Array<{ name: string; size: number; type: string; url: string }>;
  }): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.post("v1/workspace/campaign/files", body);
  },

  getFileById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/workspacefile/${id}`);
  },

  deleteFileById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.delete(`v1/workspacefile/${id}`);
  },

  updateFileById(id: string, body: { name: string }): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.put(`v1/workspacefile/${id}`, body);
  },

  getAllSportsPlay(): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/sportsplay`);
  },

  saveSportsPlay(body: { meta: any, playId: string, strategyName: string, strategyDescription: string }): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.put(`v1/sportsplay/${body.playId}`, { meta: body.meta, strategyName: body.strategyName, strategyDescription: body.strategyDescription });
  },

  addSportsFile(body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.post('v1/workspacefile', body);
  },
  // ** Favourite File
  favouriteFile(id: string): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.put(`v1/workspacefile/expression/${id}`);
  },

  // POLLS APIS
  addPoll(body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.post(`v1/workspace-polls`, body);
  },

  getAllPolls({
    workspaceId: workspaceId,
    page = 1,
    limit = 10,
    searchText = "",
  }: IWorkspacePollParams): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(
      `v1/workspace-polls?workspaceId=${workspaceId}&page=${page}&limit=${limit}&searchText=${searchText}`
    );
  },

  getPollById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/workspace-polls/${id}`);
  },

  getAllPollsByWorkspaceId({ id }: { id: string }): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/workspace-polls/workspace/${id}`);
  },

  addVoteToPoll(body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.post(`v1/workspace-polls-answer`, body);
  },

  updatePollAnsCount(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.patch(`/polls/option/${id}`, body);
  },

  endPoll(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.patch(`v1/workspace-polls/end/${id}`, body);
  },
  // BRAND ASSETS
  getBrandAssets(): Promise<AxiosResponse> {
    return ServerlessSharedAssets.get("v1/assets");
  },
  addBrandAssets(body: IBrandAssets): Promise<AxiosResponse> {
    return ServerlessSharedAssets.post("v1/assets", body);
  },

  updateBrandAssets(id: string, body: IBrandAssets): Promise<AxiosResponse> {
    return ServerlessSharedAssets.put(`v1/assets/${id}`, body);
  },

  deleteBrandAssets(id: string): Promise<AxiosResponse> {
    return ServerlessSharedAssets.delete(`v1/assets/${id}`);
  },
  
  // // //  FILE COMMENTS WORKSPACE

  // // get file comments by file id
  getFileComments(id: string): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/workspaceannotation/file/${id}`);
  },

  // // add comments by documents id
  addComment(body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.post(`v1/workspaceannotation`, body);
  },

  deleteComment(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.delete(`v1/workspaceannotation/${id}`, body);
  },

  updateAnnotationComment(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.put(`v1/workspaceannotation/${id}`, body);
  },

  addCommentReply(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.put(`v1/workspaceannotation/reply/${id}`, body);
  },

  deleteCommentReply(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.delete(`v1/workspaceannotation/reply/${id}`, body);
  },

  addCommentLike(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.put(`v1/workspaceannotation/expression/${id}`, body);
  },

  /// Workspace Agenda API
  getAgendaByWorkspaceId(id: string): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/agenda/${id}`);
  },
  updateWorkspaceAgenda(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.patch(`v1/agenda/${id}`, body);
  },
  // get agenda by workspace id for dropdown

  getAgendaByWorkspaceIdForDropdwon({ workspaceId, searchText = "" }: { workspaceId: string, searchText?: string }): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/workspacefilev1/workspace/agenda/${workspaceId}?search=${searchText}`);
  },
  createRecentViewFile(body: string): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.post(`v1/workspacefileview`, body);
  },
  GetRecentViewsFilesByWorkspaceId({ workspaceId, searchText }: { workspaceId: string, searchText: string }): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/workspacefileviewv1/workspace/${workspaceId}?searchText=${searchText}`);
  },
  GetRecentUpdatedFilesByWorkspaceId({ workspaceId, searchText = "" }: { workspaceId: string, searchText: string }): Promise<AxiosResponse> {
    return ServerlessSharedWorkspace.get(`v1/workspacefile/recent/${workspaceId}?searchText=${searchText}`);
  },
};

export default Services;


export const fetchWsChatDataByWSId = async (
  workspaceId: string,
): Promise<IWSChatInfo | null> => {
  try {
    const res = await ServerlessSharedWorkspace.get<{ data: IWSChatInfo }>(
      `v1/workspace/${workspaceId}/chatData`,
    );

    return res.data.data;
  } catch (err) {
    console.log(err);
    return null;
  }
};