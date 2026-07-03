import requests from "./http.service";
import { AxiosResponse } from "axios";
import { ServerlessCore } from "./httpServerless.service";

const IndustryServices = {
  getAllIndustries(): Promise<AxiosResponse> {
    return requests.get("/industry");
  },
  getAllIndustriesPublicly(): Promise<AxiosResponse> {
    return ServerlessCore.get("/industries");
  },
  addNewIndustry(data:any): Promise<AxiosResponse> {
    return requests.post("/industry/admin", data);
  },
  getAllChannel(): Promise<AxiosResponse> {
    return requests.get("/channel");
  },

  getAllForGuest(): Promise<AxiosResponse> {
    return requests.get(`/industry/guest`);
  },
  
};

export default IndustryServices;
