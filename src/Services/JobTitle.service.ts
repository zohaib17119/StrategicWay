import requests from "./http.service";
import { AxiosResponse } from "axios";
import { Pagination } from "src/types/api";

const JobTitleServices = {
  getAllJobTitle(): Promise<AxiosResponse> {
    return requests.get("/jobtitle");
  },
  addNewJobTitle(data:any): Promise<AxiosResponse> {
    return requests.post("/jobtitle", data);
  },
};

export default JobTitleServices;
