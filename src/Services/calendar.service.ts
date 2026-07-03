/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from "axios";
import { ServerlessSharedCalender } from "./httpServerless.service";

const Services = {
  getCalendarSchedule(startDate: any, endDate: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.get(
      `/sales-assistant-call-scheduling?startDate=${startDate}&endDate=${endDate}`
    );
  },
};

export default Services;
