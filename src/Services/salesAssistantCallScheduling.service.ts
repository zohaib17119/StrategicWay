/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from "axios";
import { ServerlessSharedCalender } from "./httpServerless.service";

const Services = {
  updateScheduledCall(data: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.put("/sales-assistant-call-scheduling", data);
  },
  deleteScheduledInterview(id: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.delete(`/sales-assistant-call-scheduling/delete?id=${id}`);
  },
  getScheduleInterview(startDate: any, endDate: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.get(
      `/sales-assistant-call-scheduling?startDate=${startDate}&endDate=${endDate}`
    );
  },
  getScheduleCallDetail(id: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.get(`/sales-assistant-call-scheduling/${id}`);
  },
  getOpenScheduleInterviewDetail(id: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.get(`/recruitment/interview/open/${id}`);
  },
  joinScheduleInterviewMeeting(id: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.get(`/sales-assistant-call-scheduling/joinInterviewCall/${id}`);
  },
  joinScheduleInterviewAsGuestMeeting(id: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.get(`/sales-assistant-call-scheduling/open/joinInterviewCall/${id}`);
  },
};

export default Services;
