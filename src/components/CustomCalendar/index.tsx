import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid' // a plugin!
import interactionPlugin from "@fullcalendar/interaction" // needed for dayClick
import timeGridPlugin from '@fullcalendar/timegrid'
import EventDetailModal from "../Modals/EventDetailsModal";
import { ScheduleEnums } from "src/pages/Calendar/CustomEvent";
import { useAuth } from "src/hooks/useAuth";
import InstantMeeting from "../Modals/InstantMeeting";
import "./styles.css";

interface ICalendarProps {
  events?: any[];
  getScheduleInterview?: Function;
  customEvent?: Function;
  onEventClick?: Function;
  customDate?: Date;
  highlightEventId?: string;
  date?: any;
  localizer?: any;
  min?: any;
  max?: any;
  formats?: any;
  step?: any;
  defaultView?: any;
  defaultDate?: any;
  startAccessor?: any;
  endAccessor?: any;
  dateCellWrapper?: any;
  components?: any;
  onSelectSlot?: any;
  toolbar?:boolean,
  onSelectEvent?: any;
  setCustomDate?: any;
  autoheight?: boolean;
}
const CustomCalendar = ({
  events,
  getScheduleInterview,
  customEvent,
  onEventClick,
  autoheight = false,
  toolbar = true,
  customDate,
  highlightEventId,
}: ICalendarProps) => {
  const navigate = useNavigate();
  let today = moment();
    const { user } = useAuth() as any;
  const calendarRef = useRef<FullCalendar | null>(null);
  const lastFocusRef = useRef<{ eventId: string; dateKey: string } | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [isInstantMeetingVisible, setInstantMeetingVisible] = useState(false);

  const selectedEventId =
    selectedEvent?._id ?? selectedEvent?.event_id ?? selectedEvent?.id;

  const isPerformanceReview = selectedEvent?.type == ScheduleEnums.PerformanceReview;

  const performanceReviewAdminId =
    selectedEvent?.data?.performanceReview?.adminReview?.admin?._id ??
    selectedEvent?.data?.performanceReview?.admin?._id ??
    selectedEvent?.data?.admin?._id;

  const selectedEventIsHostByRole =
    isPerformanceReview && Boolean(performanceReviewAdminId) && performanceReviewAdminId == user?._id;

  const selectedEventStatus = String(selectedEvent?.data?.meetingStatus ?? "").toLowerCase();
  const selectedEventIsCreatedByCurrentUser = selectedEvent?.createdBy == user?._id;
  const selectedEventIsHost = isPerformanceReview
    ? selectedEventIsHostByRole
    : selectedEventIsCreatedByCurrentUser;
  const selectedEventMeetingLink =
    selectedEvent?.type == ScheduleEnums.PerformanceReview
      ? `/performance-review-meeting/${selectedEventId}`
      : `/event/schedule-meeting/${selectedEventId}`;
  const selectedEventHeading =
    selectedEvent?.type == ScheduleEnums.PerformanceReview
      ? "Performance Review"
      : selectedEvent?.data?.eventName;

  function handleEventClick (eventInfo) {
    const currentEventInfo = {...eventInfo.event.extendedProps};
    if (currentEventInfo?.type == ScheduleEnums.SalesAssistantCallSchedule) {
      currentEventInfo['start'] = eventInfo.event.extendedProps?.fromTime;
      currentEventInfo['end'] = eventInfo.event.extendedProps?.toTime;
      setSelectedEvent(currentEventInfo);
      setShowModal(true);
    } else if (currentEventInfo?.type == ScheduleEnums.RecruitmentInterview) {
      navigate(`/recruiting/interview-detail/${currentEventInfo?._id}`);
    } 
    else if (currentEventInfo?.type == ScheduleEnums.SportsRecruitmentInterview) {
      navigate(`/sports-recruiting/interview-detail/${currentEventInfo?._id}`);
    }
    
    else if (currentEventInfo?.type == ScheduleEnums.Event) {
      navigate(`/event-detail/${currentEventInfo?.data?._id}`);
    } else if (currentEventInfo?.type == ScheduleEnums.ScheduleMeetingEvent) {
      setSelectedEvent(currentEventInfo);
      setInstantMeetingVisible(true);
    } else if (currentEventInfo?.type == ScheduleEnums.PerformanceReview) {
      setSelectedEvent(currentEventInfo);
      setInstantMeetingVisible(true);
    } else if (currentEventInfo?.type == ScheduleEnums.SocialCampaign) {
      navigate(`/social-strategy-engine/execution/social-campaign-detail/${currentEventInfo?._id}`);
    }
  };

  const handleClose = () => setShowModal(false);
  
  const handleStartMeeting = () => {
    if(selectedEvent?.data?.meetingStatus == "ended"){
      handleClose()
    }else{
      handleClose();
      setTimeout(()=>{
        navigate(`/sales/schedule-meeting/${selectedEvent.event_id}`);
      },850);
    }
  };
  const handleDatesSet = (arg) => {
    getScheduleInterview(arg?.start, arg?.end);
    // Here you can handle actions for prev, next, or today button click
    // Example: Fetch new data based on current view date range
  };

  useEffect(() => {
    if (!customDate || !highlightEventId || !calendarRef.current) return;
    const dateKey = customDate.toISOString().slice(0, 10);
    const alreadyFocused =
      lastFocusRef.current?.eventId === String(highlightEventId) &&
      lastFocusRef.current?.dateKey === dateKey;
    if (alreadyFocused) return;

    const calendarApi = calendarRef.current.getApi();
    calendarApi.changeView("timeGridDay", customDate);

    const matchedEvent = events?.find(
      (event: any) => String(event?.id ?? event?.event_id ?? event?._id) === String(highlightEventId)
    );
    if (matchedEvent?.start && typeof (calendarApi as any).scrollToTime === "function") {
      const scrollTo = moment(matchedEvent.start).format("HH:mm:ss");
      setTimeout(() => {
        (calendarApi as any).scrollToTime(scrollTo);
      }, 0);
    }

    lastFocusRef.current = { eventId: String(highlightEventId), dateKey };
  }, [customDate, highlightEventId, events]);

  const handleButtonTextForJoinScheduleEvent = () => {
    const startLabel = isPerformanceReview ? "Start Meeting" : "Start Event";
    const resumeLabel = isPerformanceReview ? "Resume Meeting" : "Resume Event";
    const joinLabel = isPerformanceReview ? "Join Meeting" : "Join Event";
    const endedLabel = isPerformanceReview ? "Meeting Ended" : "Event Ended";

    if (selectedEventStatus === "ended") return endedLabel;

    if (isPerformanceReview) {
      if (selectedEventIsHost && selectedEventStatus === "pending") return startLabel;
      if (selectedEventIsHost && selectedEventStatus === "completed") return "Completed";
      if (selectedEventIsHost && selectedEventStatus === "started") return resumeLabel;
      if (!selectedEventIsHost && selectedEventStatus === "started") return joinLabel;
      if (!selectedEventIsHost && selectedEventStatus === "pending") return "Not Started";
      if (!selectedEventIsHost && selectedEventStatus === "completed") return "Completed";

      return "Not Started";
    }

    if (selectedEventIsCreatedByCurrentUser && selectedEventStatus === "pending") return startLabel;
    if (selectedEventIsCreatedByCurrentUser && selectedEventStatus === "started") return resumeLabel;
    if (!selectedEventIsCreatedByCurrentUser && selectedEventStatus === "started") return joinLabel;
    if (!selectedEventIsCreatedByCurrentUser && selectedEventStatus === "pending") return "Not Started";
    return "";
  };

  const handlePressForJoinScheduleEvent = () => {
    if (selectedEventStatus === "ended") return;

    if (isPerformanceReview) {
      const canOpen =
        selectedEventIsHost || (!selectedEventIsHost && selectedEventStatus === "started");
      if (!canOpen) return;

      setInstantMeetingVisible(false);
      setTimeout(() => {
        window.open(selectedEventMeetingLink, "_blank");
      }, 850);
      return;
    }

    if (selectedEventIsCreatedByCurrentUser && selectedEventStatus !== "ended") {
      setInstantMeetingVisible(false);
      setTimeout(() => {
        window.open(selectedEventMeetingLink, "_blank");
      }, 850);
    } else if (!selectedEventIsCreatedByCurrentUser && selectedEventStatus == "started") {
      setInstantMeetingVisible(false);
      setTimeout(() => {
        window.open(selectedEventMeetingLink, "_blank");
      }, 850);
    } else return;
  }

  return (
    <>
      <div className="dateTimeCalenderRim">
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
          }}
          height={autoheight ? 'auto' : 650}
          initialView='dayGridMonth'
          editable={true}
          selectable={true}
          selectMirror={true}
          dayMaxEvents={true}
          dayMaxEventRows={true}
          weekends={true}
          events={events}
          eventClassNames={(arg) =>
            highlightEventId && String(arg.event.id) === String(highlightEventId)
              ? ["event-highlight"]
              : []
          }
          eventClick={handleEventClick}
          datesSet={handleDatesSet} // Add this line to handle date changes
        />
        {selectedEvent && (
          <EventDetailModal
            show={showModal}
            handleClose={handleClose}
            event={selectedEvent}
            handleStartMeeting={handleStartMeeting}
          />
        )}
        <InstantMeeting
          show={isInstantMeetingVisible}
          setShow={setInstantMeetingVisible}
          Meetinglink={selectedEventMeetingLink}
          Password={selectedEvent?.type == ScheduleEnums.PerformanceReview ? undefined : selectedEvent?.data?.meetingPassword}
          heading={selectedEventHeading}
          btnText={handleButtonTextForJoinScheduleEvent()}
          Proceed={() => handlePressForJoinScheduleEvent()}
        />
      </div>
    </>
  );
};

export default CustomCalendar;
