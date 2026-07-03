/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from "axios";
import { ServerlessSharedCommunity, ServerlessSharedUser } from "./httpServerless.service";

enum RewardStatus {
  SENT = "sent",
  REDEEMED = "redeemed",
}

const RewardsServices = {
  add(body: {
    userIdFrom: string;
    userIdTo: string;
    timestamp: string;
    points: number;
    status: RewardStatus;
    message?: string;
  }): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedCommunity.post(`/rewards/add`, body);
  },
  getUsers(): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedUser.get(`/v1/user-profile`);
  },
  getRewards(): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedCommunity.get(`/rewards`);
  },
  getRewardsPage(limit: number, page: number): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedCommunity.get(`/rewards/page`,
      {
        params: {
          page: page,
          limit: limit
        }
      });
  },
  redeemReward(utid: string, points: number): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedCommunity.post(`/rewards/redeem`, { utid, points });
  }
};

export default RewardsServices;
