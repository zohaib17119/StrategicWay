import { AxiosResponse } from 'axios';
import { ServerlessSharedCalender } from './httpServerless.service';


const ScheduleEventService = {
  createInstantMeeting(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.post('/schedule-event/create-instant-meeting',payload);
  },
  createScheduleMeetingEvent(payload: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.post('/schedule-event/create-schedule-meeting',payload);
  },
  joinMeetingViaUser(scheduleId: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.get(`/schedule-event/joinMeeting/${scheduleId}`);
  },
  joinMeetingViaGuest(scheduleId: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.get(`/schedule-event/open/joinMeeting/${scheduleId}`);
  },
  endMeeting({scheduleId, meetingStatus}: any): Promise<AxiosResponse> {
    return ServerlessSharedCalender.get(`/schedule-event/update-meeting-status?scheduleId=${scheduleId}&meetingStatus=${meetingStatus}`);
  },
};

export default ScheduleEventService;