import { getCurrentMonthAndYear } from "src/utils/date";
import requests from "./http.service";
import { AxiosResponse } from "axios";
import { Pagination } from "src/types/api";

const ChannelServices = {
  getAllChannel(): Promise<AxiosResponse> {
    return requests.get("/channel");
  },
  addNewChannel(data:any): Promise<AxiosResponse> {
    return requests.post("/channel", data);
  },
};

export default ChannelServices;
