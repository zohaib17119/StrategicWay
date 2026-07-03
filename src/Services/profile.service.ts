/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from 'axios'
import requests from '../Services/http.service';
import { IPatchHashUserPasswordForm, IUpdateBulkUsers, IUpdateProfilePic } from 'src/types/profile';
import { ServerlessSharedUser, ServerlessUser } from './httpServerless.service';


const ProfileServices = {
  add(body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.post(`v1/user-profile/create-business-admin`, body);
  },
  // has to remove this
  update(body: any): Promise<AxiosResponse<any, any>> {
    return requests.put(`/me`, body);
  },
  //update profile new api
  updateProfile(body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.patch(`v1/user-profile`, body);
  },
  //update user by admin
  updateUserByAdmin(id: string, body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.patch(`v1/user-profile/updateByAdmin/${id}`, body);
  },
  get(userId: string): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.get(`/v1/user-profile/${userId}`);
  },
  updateUserInfo(userId: any, body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.put(`/user/${userId}`, body);
  },
  updateProfileByEmail(email: any, body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.post(`/user-profile/`, body);
  },

  getBusinessByHash(hash: string): Promise<AxiosResponse<any, any>> {
    return requests.post(`/business/setup`, {
      hash: hash
    });
  },

  getUserByHash(hash: string): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.get(`/v1/user-profile/getByHash/${hash}`);
  },

  setHashUserPassword(id: string, body: IPatchHashUserPasswordForm): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.patch(`v1/user-profile/setupPassword/${id}`, body);
  },

  addByAdmin(body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.post(`v1/user-profile/addByAdmin`, body);
  },

  deleteUsers(body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.delete(`v1/user-profile`, { data: body });
  },


  updateProfilePic(body: IUpdateProfilePic): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.patch(`v1/user-profile/changeProfile`, body);
  },

  addfcmToken(fcmToken: string): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.post(`v1/user/fcm`, { fcm_token: fcmToken });
  },
  registerDevice(fcmToken: string, role: string = 'user'): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.post(`v1/${role}/notification/register-device`, {
      deviceToken: fcmToken,
      type: "Web"
    });
  },
  backupUsers(usersIds: string[]): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.patch(`/v1/user-profile/backupUsers`, { usersIds });
  },
  getUsersRecommendations(): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.get(`/v1/user/getuserrecommendation`);
  },

  updateSkills(body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.post(`/v1/user/updateskills`, body);
  },
  updateCulture(body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.post(`/v1/user/updateculture`, body);
  },
  updateExperience(body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.post(`/v1/user/updateexperience`, body);
  },
  updatebio(body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.post(`/v1/user/updatebio`, body);
  },
  getFollowings(): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.get(`/v1/user/following`);
  },

  updateProfileViewCount(id: string): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.get(`/v1/user/increaseProfileCount/${id}`);
  },

  getFollowers(): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.get(`/v1/user-community/getFollowings`);
  },
  sendEmailInvitationtoUsers(usersIds: string[]): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.post(`/v1/user-profile/send-invites`, { usersIds });
  },

  editUsersInBulk(data: IUpdateBulkUsers): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.patch(`/v1/user-profile/editUsersInBulk`, data);
  },
};

export default ProfileServices;
