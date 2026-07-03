/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from "axios";
import { ServerlessSharedCampaign, ServerlessSharedCommunity } from "./httpServerless.service";

const Services = {
  getTransactionPoints(): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get("/transaction/getpoints");
  },
  deductionFromTransactionPoints({
    amount,
  }: {
    amount: number;
  }): Promise<AxiosResponse> {
    return ServerlessSharedCommunity.get(`/transaction/run-campaign/${amount}`);
  },
  getAllCampaigns({
    page,
    limit,
  }: {
    page: number;
    limit: number;
  }): Promise<AxiosResponse> {
    return ServerlessSharedCampaign.get(`/campaign?page=${page}&limit=${limit}`);
  },
  getAllWorkspaceCampaigns({
    workspaceId,
  }: {
    workspaceId?: string;
    page?: number;
    limit?: number;
  }): Promise<AxiosResponse> {
    return ServerlessSharedCampaign.get(`/campaign/getByWorkspaceId/${workspaceId}`);
  },
  getCampaignsByStatus(
    status: any,
    {
      page,
      limit,
    }: {
      page: number;
      limit: number;
    }
  ): Promise<AxiosResponse> {
    return ServerlessSharedCampaign.get(`/campaign/byStatus?status=${status}&page=${page}&limit=${limit}`)
  },
  getCampaignDetail(campaignId: any): Promise<AxiosResponse> {
    return ServerlessSharedCampaign.get(`/campaign/getById?Id=${campaignId}`);
  },
  getCampaignGoals(): Promise<AxiosResponse> {
    return ServerlessSharedCampaign.get(`/campaign-goal`);
  },
  postCampaign(data: any): Promise<AxiosResponse> {
    return ServerlessSharedCampaign.post("/campaign", data);
  },
  updateCampaign(data: any, id: any): Promise<AxiosResponse> {
    return ServerlessSharedCampaign.put(`/campaign?id=${id}`, data);
  },
  changeCampaignStatus(params: any): Promise<AxiosResponse> {
    return ServerlessSharedCampaign.get(
      `/campaign/updateStatus?id=${params?.id}&status=${params?.status}`);
  },
  deleteCampaign(id: any): Promise<AxiosResponse> {
    return ServerlessSharedCampaign.delete(`/campaign?id=${id}`)
  },
  getGraphInfo(params: any): Promise<AxiosResponse> {
    return ServerlessSharedCampaign.get(`/campaign/getGraphData?startDate=${params?.startDate}&endDate=${params?.endDate}`);
  },
};

export default Services;
