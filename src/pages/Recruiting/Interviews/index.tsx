import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import {
  userJobApplicants,
  userAllScheduleInterviews,
} from "src/store/apps/recruitment";
import { useAuth } from "src/hooks/useAuth";
import { AppDispatch } from "src/store";
import Loading from "src/components/Loading";
import Button from 'src/components/common/Button'
import CustomCalendar from "src/components/CustomCalendar";
import "./Interviews.css";
import Heading from 'src/components/common/Heading';
import { renderCustomEvents, onEventClick, ScheduleEnums } from "src/pages/Calendar/CustomEvent";

const Interviews = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const store = useSelector((state: any) => state.recruitment);
  const { permission, user } = useAuth();
  const { jobApplicants, scheduleInterviews } = useSelector(
    (state: any) => state.recruitment
  );
  const [allScheduleInterviews, setAllScheduleInterviews] = useState([]);
  const [customDate, setCustomDate] = useState<Date>(new Date());

  const getScheduleOfSelectedDate = (startDate: any, endDate: any) => {
    const currentDateTimeStamp = startDate?.getTime();
    const endDateTimeStamp = new Date(endDate)?.getTime();
    dispatch(
      userAllScheduleInterviews({
        startDate: currentDateTimeStamp,
        endDate: endDateTimeStamp,
        existingScheduleInterview: scheduleInterviews,
      })
    );
  };
  useEffect(() => {
    dispatch(userJobApplicants(1));
  }, []);
  useEffect(() => {
    let compiledInterviews: any[] = [];
    if (scheduleInterviews?.length > 0) {
      scheduleInterviews?.map((interviewInfo) => {
        const startTime = new Date(interviewInfo?.fromTime)?.getTime();
        const endTime = new Date(interviewInfo?.toTime)?.getTime();
        compiledInterviews.push({
          id: interviewInfo?._id,
          event_id: interviewInfo?._id,
          title: interviewInfo?.type == ScheduleEnums.SalesAssistantCallSchedule ? "Meeting" : interviewInfo?.type == ScheduleEnums.RecruitmentInterview ? 'Interview' : interviewInfo?.type == ScheduleEnums.Event ? 'Event' : 'Meeting',
          start: new Date(startTime),
          end: new Date(endTime),
          extendedProps: {
            data: interviewInfo.data,
            hosts: interviewInfo.data.hosts,
            jobId: interviewInfo.data.jobId,
            associatedUsers: interviewInfo.data.associatedUsers
          },
          ...interviewInfo,
        });
      });
    }
    setAllScheduleInterviews(compiledInterviews);
  }, [scheduleInterviews]);
  return (
    <Loading
      loaded={store.status === "pending" ? false : true}
      loaderContainerClass=""
      loaderWrapperClass=""
    >
      <div className="jobs_main_wrapper">
        <div className="jobs_header">
          <div className="d-flex align-items-center">
            <Heading label="Calendar" className="f28" />
            {permission["scheduleMeeting"] || permission["AiScheduleMeeting"] || permission["instantMeeting"] ? (
              <div className="addjob_button mx-4">
                <Button
                  variant="filled"
                  label="Schedule interview"
                  color="primary"
                  size="medium"
                  type="button"
                  onClick={() => {
                    if (jobApplicants?.applicants?.length > 0) {
                      navigate("/recruiting/schedule-interview");
                    } else {
                      toast.error(
                        "No candidate available for scheduling interview"
                      );
                    }
                  }}
                />
              </div>
            ) : null}
          </div>
        </div>

        <div className="calendar_view calendarRecruitment">
          <CustomCalendar
            events={allScheduleInterviews}
            getScheduleInterview={getScheduleOfSelectedDate}
            customDate={customDate}
            customEvent={({ event }) => renderCustomEvents(event)}
            onEventClick={({ event }) => onEventClick(event, navigate)}
          />
        </div>
      </div>
    </Loading >
  );
};

export default React.memo(Interviews);
