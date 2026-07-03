import { AxiosResponse } from "axios";
import requests from "./http.service";
import { ServerlessSharedBookkeeping } from "./httpServerless.service";

const QuickbooksService = {
  getConnectUrl(): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.get("/v1/quickbooks/management/connect");
  },

  getStatus(): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.get("/v1/quickbooks/management/status");
  },

  disconnect(): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.post("/v1/quickbooks/management/disconnect");
  },

  sync(): Promise<AxiosResponse<any, any>> {
    return ServerlessSharedBookkeeping.post("/v1/quickbooks/management/sync");
  },
};

export default QuickbooksService;
