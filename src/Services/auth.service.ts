/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { AxiosResponse } from "axios";
import requests, { ApiSession } from "../Services/http.service";
import { Pagination } from "../types/api";
import cookies from "src/utils/cookies";
import { ServerlessCore, ServerlessSharedUser } from "./httpServerless.service";
import { ServerlessAuth, ServerlessUser } from "./httpServerless.service";

const AuthServices = {
  async login(body: any): Promise<AxiosResponse<any, any>> {
    return await ServerlessAuth.post(`/login`, body);

  },
  async userWithPermissions(): Promise<AxiosResponse<any, any>> {
    return await ServerlessUser.get(`/v1/user-with-permissions`);

  },
  async GetAllAssociateUsers(): Promise<AxiosResponse<any, any>> {
    return await ServerlessSharedUser.get(`/v1/user-association`);
  },
  async verify(): Promise<AxiosResponse<any, any>> {
    return ServerlessAuth.get(`/verify`);
  },

  logout(): Promise<AxiosResponse<any, any>> {
    return ServerlessAuth.get(`/logout`);
  },
  baseURL: import.meta.env.VITE_APP_BASE_URL,

  // // <--- change this one
  // async logout(): Promise<AxiosResponse<any, any>> {
  //   // bare axios instance without your interceptors/globalAbort
  //   const token = cookies.get("accessToken");
  //   return axios.delete(`${AuthServices.baseURL}/signout`, {
  //     headers: {
  //       Accept: "application/json",
  //       "Content-Type": "application/json",
  //       // pass token one last time manually if your API expects it
  //       ...(token ? { Authorization: `Bearer ${token}` } : {}),
  //       // and explicitly bypass our cancel/block logic
  //       "X-Bypass-Cancel": "1",
  //     },
  //   });
  // },


  async logoutServerless(): Promise<AxiosResponse<any, any>> {
    return ServerlessAuth.delete(`/logout`);
  },

  // 🔹 UPDATED: verifyOTP also stores tokens (for MFA login flow)
  async verifyOTP(body: any): Promise<AxiosResponse<any, any>> {
    const res = await requests.post(`/user/auth/verify-otp`, body);

    try {
      const data = res.data?.data || res.data;
      const tokens = data?.tokens;

      if (tokens?.accessToken && tokens?.refreshToken) {
        ApiSession.setTokens(tokens.accessToken, tokens.refreshToken);
      }
    } catch (e) {
      console.error("Failed to set tokens after OTP verify:", e);
    }

    return res;
  },


  // GetAllAssociateUsers(): Promise<AxiosResponse<any, any>> {
  //   return requests.get(`/user-association`);
  // },
  AddNewUsersAssociateUsers(body: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.post(`v1/user-association`, body);
  },
  updateMFA(body: any): Promise<AxiosResponse<any, any>> {
    return requests.put(`/user/auth/update-mfa`, body);
  },

  resendPhoneVerficationOtpsendOtp(body: any): Promise<AxiosResponse<any, any>> {
    return requests.post(`/user/auth/send-phone-verification-otp`, body);
  },

  verifyPhoneVerficationOtpsendOtp(body: any): Promise<AxiosResponse<any, any>> {
    return requests.post(`/user/auth/verify-phone-verification-otp`, body);
  },

  forgetPassword(body: any): Promise<AxiosResponse<any, any>> {
    return requests.post(`/user/auth/forget-password`, body);
  },

  verifyOTPToken(body: any): Promise<AxiosResponse<any, any>> {
    return requests.post(`/user/auth/verify-otp-token`, body);
  },

  resetPassword(body: any): Promise<AxiosResponse<any, any>> {
    return requests.post(`/user/auth/reset-password`, body);
  },

  signup(body: any): Promise<AxiosResponse<any, any>> {
    return requests.post(`/signup`, body);
  },

  getAllMyFollowers(): Promise<AxiosResponse<any, any>> {
    return requests.post(`/user-community/get-followers`);
  },

  resendOTP(body: any): Promise<AxiosResponse<any, any>> {
    return requests.post(`/user/auth/resend-otp`, body);
  },

  businessAdd(body: any): Promise<AxiosResponse<any, any>> {
    return requests.post(`/business`, body);
  },

  getUsers(pagination: Pagination, includeMyProfile: boolean): Promise<AxiosResponse<any, any>> {
    if (pagination && includeMyProfile) return ServerlessSharedUser.get(`/v1/user-profile?page=${pagination?.page}&limit=${pagination?.limit}&includeMyProfile=${true}`);
    else if (pagination && !includeMyProfile) return ServerlessSharedUser.get(`/v1/user-profile?page=${pagination?.page}&limit=${pagination?.limit}`);
    else return ServerlessSharedUser.get(`/v1/user-profile`);
  },
  getUser(userId: string): Promise<AxiosResponse<any, any>> {
    return requests.get("/user", {
      params: {
        userId: userId,
      },
    });
  },
  addUser(body: any): Promise<AxiosResponse<any, any>> {
    return requests.post(`/createuser`, body);
  },

  resetPasswordInSetting(body: any): Promise<AxiosResponse<any, any>> {
    return requests.patch(`/user/auth/setting/password-reset`, body);
  },
  getScoreCardData(query: string): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.get(`v1/user-profile/scorecard-stats?${query}`);
  },
  resetPasswordByAdmin(
    id: string,
    body: any
  ): Promise<AxiosResponse<any, any>> {
    return requests.patch(`/user/auth/password-reset/${id}`, body);
  },
  bulkPasswordReset(body: { userIds: string[]; password: string }): Promise<AxiosResponse<any, any>> {
    return requests.patch(`/user/auth/bulk-password-reset`, body);
  },
  getUsersWithSurveyPermission(query: any): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.get(`v1/user/getUserWithSurveyPermission?${query?.params}`);
  },

};

export default AuthServices;
