/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from "axios";
import { IBrandAssets, IEventTypeForm } from "src/types/event";
import { ServerlessSharedCommunity } from "./httpServerless.service";

const Services = {
  getAll(): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get("/event");
  },
  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/event/${id}`);
  },
  add(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post("/community/post/createEvent", body);
  },
  // delete post or events
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.delete(`/community/post/${id}`);
  },
  // update post or events
  updateEvent(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.patch(`/community/post/updateEvent/${id}`, body);
  },

  update(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.put(`/workspace/${body._id}`, body);
  },

  addListener(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post("/event/addListener", body);
  },

  // FOLDER API
  createFolder(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post("/workspace/folder", body);
  },

  favouriteFolder(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/workspace/folder/favorite`, body);
  },

  updateFolder(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.put(`/workspace/folder/${id}`, body);
  },

  deleteFolder(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.delete(`/workspace/folder/${id}`);
  },

  // FILE API
  uploadFile(
    workspace_name: string,
    workspace_id: string,
    folder_name: string,
    file: any
  ): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(
      `/file/workspace-uploadToS3?destination=${workspace_name}-${workspace_id}/${folder_name}`,
      file
    );
  },

  addFileData(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/workspace/file`, body);
  },

  getFileById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/workspace/file/${id}`);
  },

  // ** Favourite File
  favouriteFile(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/workspace/folder/file`, body);
  },

  // POLLS APIS
  addPoll(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/workspace-polls`, body);
  },

  getAllPolls(): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/workspace-polls`);
  },
  updatePollAnsCount(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.patch(`/polls/option/${id}`, body);
  },

  // BRAND ASSETS
  getBrandAssets(): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get("/assets");
  },
  addBrandAssets(body: IBrandAssets): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post("/assets", body);
  },



  // // add comments by documents id
  addComment(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.patch(`/comments/${id}`, body);
  },

  deleteComment(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.delete(`/comments/${id}`, body);
  },

  addCommentReply(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.patch(`/comments/reply/${id}`, body);
  },

  deleteCommentReply(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.delete(`/comments/reply/${id}`, body);
  },

  addCommentLike(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.patch(`/comments/like/${id}`, body);
  },

  /// Workspace Agenda API
  getAgendaByWorkspaceId(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/agenda/${id}`);
  },
  updateWorkspaceAgenda(id: string, body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.patch(`/agenda/${id}`, body);
  },
  getEventsByUser(query: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/community/post/getEvents?${query}`);
  },
  getTodaysEvents(): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/community/post/events/getTodaysEvents`);
  },
  getEventDetail(eventId): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post("/community/post/getEventDetail", { eventId });
  },
  joinEvent(eventId): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post("/community/post/joinEvent", { eventId, roomId: "" });
  },

  addEventToCalender(eventId: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post("/community/post/add-to-calender", { eventId });
  },



  /// Event type APIs
  getAllEventType(): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get("/event-type");
  },
  getByIdEventType(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/event-type/${id}`);
  },
  addEventType(body: IEventTypeForm): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post("/event-type", body);
  },
  updateEventType(id: string, body: IEventTypeForm): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.put(`/event-type/${id}`, body);
  },
  deleteEventType(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.delete(`/event-type/${id}`);
  },
};

export default Services;
