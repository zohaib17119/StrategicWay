import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from 'react-router-dom';
import { Col, Row, Dropdown } from "react-bootstrap";
import { IoAdd } from "react-icons/io5";
import { AppDispatch } from "src/store";
import { userAllCalenderSchedule } from "src/store/apps/calendar";
import CustomCalendar from "src/components/CustomCalendar";
import Heading from 'src/components/common/Heading';
import { useAuth } from "src/hooks/useAuth";
import { renderCustomEvents, onEventClick, ScheduleEnums } from "src/pages/Calendar/CustomEvent";
import NewEventModal from "src/components/Modals/NewEventModal";
import { useEventSchedule } from "src/hooks/form/useEventSchedule";
import CommonModal from "src/components/Modals/CommonModal";
import CreateNewEvent from "../Events/CreateNewEvent";
import { handleRemoveWorkspaceRoom } from "src/store/apps/workspace";
import { use100Ms } from "src/hooks/use100Ms";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import IconButton from "src/components/common/IconButton";
import { FiLock } from "react-icons/fi";
import Button from 'src/components/common/Button'

const Calendar = () => {
  const navigate = useNavigate();
  const [customDate, setCustomDate] = useState<Date>(new Date());
  const [allSchedules, setAllSchedules] = useState([]);
  const [highlightEventId, setHighlightEventId] = useState<string | null>(null);
  const [addEventModal, setAddEventModal] = useState(false);
  const [calendarStartDate, setCalendarStartDate] = useState<Date>(new Date());
  const [calendarEndDate, setCalendarEndDate] = useState<Date>(new Date());
  const dispatch = useDispatch<AppDispatch>();
  const { id: routeEventId } = useParams<{ id?: string }>();
  const lastHandledHighlight = useRef<{ eventId: string; dateKey: string } | null>(null);
  const { calendarSchedules } = useSelector((state: any) => state.calendar);
  const { leaveRoom, joinCall, isConnected } = use100Ms();
  const { permission, user } = useAuth();

  const [ScheduleEventModal, setScheduleEventModal] = useState(false);


  const { createInstantMeeting, store: { status } } = useEventSchedule(null);
  const checkScheduleMeetingPermissionByRole = checkpermissionFunction(permission, "scheduleMeeting", user?.role_code)
  const checkInstantMeetingPermissionByRole = checkpermissionFunction(permission, "instantMeeting", user?.role_code)
  const checkEventPermissionByRole = checkpermissionFunction(permission, "instantMeeting", user?.role_code)

  const getScheduleOfSelectedDate = (startDate, endDate) => {
    const currentDateTimeStamp = startDate?.getTime();
    const endDateTimeStamp = new Date(endDate)?.getTime();
    dispatch(
      userAllCalenderSchedule({
        startDate: currentDateTimeStamp,
        endDate: endDateTimeStamp,
      })
    );
    setCalendarStartDate(startDate);
    setCalendarEndDate(endDate);
  };

  const createAnInstantMeetingForCurrentUser = async () => {
    const currentDate = new Date()?.getTime();
    let payload = {
      "businessId": user?.businessId || user?.business?._id,
      "fromTime": new Date(
        currentDate + 5 * 60 * 60 * 1000
      )?.toISOString(),
      "toTime": new Date(
        currentDate + (5 * 60 * 60 * 1000) + (24 * 60 * 60 * 1000)
      )?.toISOString(),
      "name": `${user?.firstName} ${user?.lastName}`,
      "email": user?.email
    };

    leaveRoom();
    dispatch(handleRemoveWorkspaceRoom());
    localStorage.removeItem("workspaceRoom");
    await createInstantMeeting(payload);
  }

  useEffect(() => {
    let compiledInterviews = [];
    if (calendarSchedules?.length > 0) {
      calendarSchedules?.map((scheduleInfo) => {
        const startTime = new Date(scheduleInfo?.fromTime)?.getTime();
        const endTime = new Date(scheduleInfo?.toTime)?.getTime();
        compiledInterviews.push({
          id: scheduleInfo?._id,
          event_id: scheduleInfo?._id,
          title: scheduleInfo?.type == ScheduleEnums.SalesAssistantCallSchedule ? "Meeting" : scheduleInfo?.type == ScheduleEnums.RecruitmentInterview ? 'Interview' : scheduleInfo?.type == ScheduleEnums.Event ? 'Event' : 'Meeting',
          start: new Date(startTime),
          end: new Date(endTime),
          extendedProps: {
            ...scheduleInfo,
            data: scheduleInfo.data,
            hosts: scheduleInfo.data.hosts,
            jobId: scheduleInfo.data.jobId,
            associatedUsers: scheduleInfo.data.associatedUsers
          },
          ...scheduleInfo,
        });
      });
    }
    setAllSchedules(compiledInterviews);
  }, [calendarSchedules]);

  useEffect(() => {
    if (!routeEventId || allSchedules?.length === 0) {
      setHighlightEventId(null);
      return;
    }

    const matchedEvent = allSchedules.find(
      (event: any) => event?.id === routeEventId || event?.event_id === routeEventId || event?._id === routeEventId
    );

    if (!matchedEvent?.start) {
      setHighlightEventId(null);
      return;
    }

    const matchedDate = new Date(matchedEvent.start);
    const dateKey = matchedDate.toISOString().slice(0, 10);
    const lastHandled = lastHandledHighlight.current;
    const alreadyHandled =
      lastHandled?.eventId === routeEventId && lastHandled?.dateKey === dateKey;

    if (!alreadyHandled) {
      setCustomDate(matchedDate);
      setHighlightEventId(routeEventId);
      lastHandledHighlight.current = { eventId: routeEventId, dateKey };
    }
  }, [routeEventId, allSchedules]);

  return (
    <section>
      <Row>
        <Col sm={12} md={12} lg={12} xl={12}>
          <Heading customClasses="f40" label="Upcoming Events" />

          {user.business.name ? <section>
            <h2 className={`f14 graphik-reg`}>
              Showing: <span className={`fw-bold`}>All Upcoming Events.</span>
            </h2>
          </section> : ""}
        </Col>
      </Row>

      <div className="d-flex justify-content-end meetingDropDown">
        <Dropdown placement="left">
          <Dropdown.Toggle as={Button} id="dropdown-custom-components" variant="outlined" icon={<IoAdd />} color="hoverYellowBorder" isLoading={status == "pending" ? true : false} label="Create" type="button" />
          <Dropdown.Menu>
            {checkScheduleMeetingPermissionByRole == "show" ? (
              <Dropdown.Item onClick={() => setAddEventModal(true)}>Schedule Meeting</Dropdown.Item>
            ) : (checkScheduleMeetingPermissionByRole == "lock" ? (
              <Dropdown.Item className="cursor-not-allowed d-flex  gap-2">
                <p className="c-gray"> Schedule Meeting </p>
                <IconButton
                  icon={<FiLock className="c-gray" />}
                  content="Upgrade to get access"
                  customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                  tooltipPlacement="top"
                  className="calenderLockBtn"
                />
              </Dropdown.Item>
            ) : null)}
            {checkInstantMeetingPermissionByRole == "show" ? (
              <Dropdown.Item onClick={() => createAnInstantMeetingForCurrentUser()}>Start Instant Meeting</Dropdown.Item>
            ) : (checkInstantMeetingPermissionByRole == "lock" ? (
              <Dropdown.Item className="cursor-not-allowed d-flex  gap-2">
                <p className="c-gray"> Start Instant Meeting </p>
                <IconButton
                  icon={<FiLock className="c-gray" />}
                  content="Upgrade to get access"
                  customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                  tooltipPlacement="top"
                  className="calenderLockBtn"
                />
              </Dropdown.Item>
            ) : null)}
            {checkEventPermissionByRole == "show" ? (
              <Dropdown.Item onClick={() => setScheduleEventModal(true)}>Schedule Event</Dropdown.Item>
            ) : (checkEventPermissionByRole == "lock" ? (
              <Dropdown.Item className="cursor-not-allowed d-flex  gap-2">
                <p className="c-gray"> Schedule Event </p>
                <IconButton
                  icon={<FiLock className="c-gray" />}
                  content="Upgrade to get access"
                  customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                  tooltipPlacement="top"
                  className="calenderLockBtn"
                />
              </Dropdown.Item>
            ) : null)}
          </Dropdown.Menu>
        </Dropdown>
      </div>
      <div className={`calendar_view scrollbar-none`}>
        <CustomCalendar
          events={allSchedules}
          getScheduleInterview={getScheduleOfSelectedDate}
          customDate={customDate}
          highlightEventId={highlightEventId ?? undefined}
          customEvent={({ event }) => renderCustomEvents(event)}
          onEventClick={(event) => onEventClick(event, navigate)}
        />
      </div>
      <NewEventModal
        show={addEventModal}
        setShow={setAddEventModal}
        getScheduleOfSelectedDate={getScheduleOfSelectedDate}
        calendarStartDate={calendarStartDate}
        calendarEndDate={calendarEndDate}
      />
      <CommonModal
        show={ScheduleEventModal}
        setShow={(e) => setScheduleEventModal(e)}
        Component={
          <>
            <CreateNewEvent
              type="modal"
              onCancel={() => setScheduleEventModal(false)}
              onSuccess={() => {
                setScheduleEventModal(false);
                getScheduleOfSelectedDate(calendarStartDate, calendarEndDate);
              }}
            />
          </>
        }
        size="w-600"
      />
    </section>
  );
};

export default Calendar;
