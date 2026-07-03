import requests from "./http.service";
import { AxiosResponse } from "axios";

export type PerformanceReviewJoinRole = "host" | "speaker";

const PerformanceReviewMeetingService = {
  getScheduleDetail(scheduleId: string): Promise<AxiosResponse> {
    return requests.get(`/sales-assistant-call-scheduling/${scheduleId}`);
  },

  joinRoom(body: { roomId: string; role: PerformanceReviewJoinRole }): Promise<AxiosResponse> {
    return requests.post(`/performance-review/join`, body);
  },
};

export default PerformanceReviewMeetingService;
