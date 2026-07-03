import { ReactNode } from "react";
import moment from "moment";

interface CandidateInfo {
  firstName: string;
  lastName: string;
}

interface JobId {
  jobTitle: string;
}

interface EventData {
  name: ReactNode;
  title: any;
  hosts?: CandidateInfo[];
  jobId?: JobId;
}

export enum ScheduleEnums {
  RecruitmentInterview = "RecruitmentInterview",
  SportsRecruitmentInterview= "SportsRecruitmentInterview",
  Event = "Event",
  SalesAssistantCallSchedule = "SalesAssistantCallSchedule",
  ScheduleMeetingEvent = "ScheduleMeetingEvent",
  SocialCampaign = "SocialCampaign",
  PerformanceReview = "PERFORMANCE_REVIEW",
}

export const renderCustomEvents = (eventInfo) => {
  const event = eventInfo;

  if (event?.extendedProps?.type === ScheduleEnums.SalesAssistantCallSchedule) {
    return (
      <div className="eventContentWrapper cursor-pointer">
        <div>
          {event?.extendedProps?.data?.hosts?.map((user, index) => (
            <p key={index}>{`${user?.firstName} ${user?.lastName}`}</p>
          ))}
        </div>
        <div className="interviewTiming">
          {moment(event?.start).format("hh:mm a")} -{" "}
          {moment(event?.end).format("hh:mm a")}
        </div>
        {event?.extendedProps?.data?.name && (
          <div className="jobHiringTitle">
            <p>Meeting schedule with:</p> {event?.extendedProps?.data?.name} 
          </div>
          
        )}
      </div>
    );
  } else if (event?.extendedProps?.type === ScheduleEnums.RecruitmentInterview) {
    return (
      <div className="eventContentWrapper cursor-pointer">
        <div>
          {event?.extendedProps?.data?.hosts?.map((candidateInfo, index) => (
            <p key={index}>
              {`${candidateInfo?.firstName} ${candidateInfo?.lastName}`}
            </p>
          ))}
        </div>
        <div className="interviewTiming">
          {moment(event?.start).format("hh:mm a")} -{" "}
          {moment(event?.end).format("hh:mm a")}
        </div>
        {event?.extendedProps?.data?.jobId?.jobTitle && (
          <div className="jobHiringTitle">
            <p>Interview:</p> {event?.extendedProps?.data?.jobId?.jobTitle}
          </div>
        )}
      </div>
    );
  } else if (event?.extendedProps?.type === ScheduleEnums.Event) {
    return (
      <div className="eventContentWrapper cursor-pointer">
        <div>
          {event?.extendedProps?.associatedUsers?.map((user, index) => (
            <p key={index}>{`${user?.firstName} ${user?.lastName}`}</p>
          ))}
        </div>
        <div className="interviewTiming">
          {moment(event?.start).format("hh:mm a")} -{" "}
          {moment(event?.end).format("hh:mm a")}
        </div>
        {event?.extendedProps?.data?.title && (
          <div className="jobHiringTitle">
            <p>Event</p> {event?.extendedProps?.data?.title}
          </div>
        )}
      </div>
    );
  }
  return null;
};

export const onEventClick = (event, navigate) => {
  if (event?.type == ScheduleEnums.RecruitmentInterview) {
    navigate(`/recruiting/interview-detail/${event?._id}`);
  } else if (event?.type == ScheduleEnums.SportsRecruitmentInterview) {
    navigate(`/sports-recruiting/interview-detail/${event?._id}`);
  }
   else if (event?.type == ScheduleEnums.Event) {
    navigate(`/recruiting/interview-detail/${event?.data?._id}`);
  } else if (event?.type == ScheduleEnums.SalesAssistantCallSchedule) {
    navigate(`/sales/schedule-meeting/${event?._id}`);
  } else if (event?.type == ScheduleEnums.SportsRecruitmentInterview) {
    navigate(`/sports-recruiting/interview-detail/${event?._id}`);
  }

};
