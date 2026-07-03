/* eslint-disable @typescript-eslint/no-explicit-any */
import { IPost } from 'src/types/post';import { AxiosResponse } from 'axios'
import { ServerlessSharedCommunity } from './httpServerless.service';

const Services = {

  getPostsByUserId(userId: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/community/post/byUser/${userId}`);
  },
  getById(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/community/${id}`);
  },
  add(body: IPost): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/community/post`, body);
  },
  update(id: string, body: IPost): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.put(`/community/${id}`, body);
  },
  delete(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.delete(`/community/post/${id}`);
  },

  /// RESOURCE GROUP SERVICES
  getAllResourceGroup(): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/resource-group`);
  },
  addResourceGroup(body: any): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/resource-group`, body);
  },

  reactPost(body): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/community/post-activity/react-post`, { ...body, deleted: false })
  },
  commentSharePost(body): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/community/post-activity/`, body)
  },
  getComments(postId: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/community/post-activity/${postId}/?action=COMMENT`);
  },
  newsFeed(): Promise<AxiosResponse> {
      return ServerlessSharedCommunity.get(`/community/post/newsFeed`)
  },
  getCommentsByPostId(postId): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/community/post-activity/getCommentsByPostId/${postId}`)
  },
  getRepliesByCommentId(commentId): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/community/post-activity/getRepliesByCommentId/${commentId}`)
  },
  getProfileById(userId): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/user-community/profile/${userId}`)
  },
  followUser(userId): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/user-community/follow`, { followUserId: userId })
  },


  /// PEER SERVICE
  getProfiles(userIds: string[]): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/user-community/getProfiles`, { userIds: userIds });
  },
  getProfilesForGuest(userIds: string[]): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.post(`/user-community/getProfilesByGuest`, { userIds: userIds });
  },
  getResourceFeed(id: string): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/resource-group/feed/${id}`);
requests.get(`${ServerlessSharedCommunity}/resource-group/feed/${id}`);
  },
};

export default Services;
