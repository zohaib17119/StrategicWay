import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEvent } from "src/hooks/form/useEvent";
import { Col, Row, Tab, Tabs } from "react-bootstrap";
import { useAuth } from "src/hooks/useAuth";
import { HiPlus } from "react-icons/hi";
import Styles from './Styles.module.scss'
import DetailCard from "src/components/common/DetailCard";
import globalStyles from 'src/global.module.scss'
import SkeletonLoading from "src/components/SkeletonLoading";
import UserListLoader from "src/components/SkeltonLoaders/UserListLoader";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { EventStatus } from "src/schema/event";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import IconButton from "src/components/common/IconButton";
import { FiLock } from "react-icons/fi";

import Button from 'src/components/common/Button'

const Index = () => {
  const { getEvents, store: { events, status } } = useEvent(null);
  const navigate = useNavigate();
  const { permission, user } = useAuth();
  // ✅ Strictly type your state
  const [eventFilters, setEventFilters] = useState<{
    month: Date;
    year: Date;
    status: string;
  }>({
    month: new Date(),
    year: new Date(),
    status: "ALL"
  });

  useEffect(() => {
    getEvents(`month=${eventFilters.month.getMonth()}&year=${eventFilters.year.getFullYear()}&status=${eventFilters.status}`)
  }, [eventFilters]);

  const checkCreateInterviewPermissionByRole =
    checkpermissionFunction(permission, "instantMeeting", user?.role_code) &&
    checkpermissionFunction(permission, "instantMeeting", user?.role_code) &&
    checkpermissionFunction(permission, "recruitment", user?.role_code);

  const checkCreateNewEventPermissionByRole =
    checkpermissionFunction(permission, "instantMeeting", user?.role_code);

  return (
    <>
      <div>
        {checkCreateNewEventPermissionByRole === "show" ? (
          <Button
            label="Event"
            variant="outlined"
            icon={<HiPlus />}
            color="hoverYellowBorder"
            onClick={() => navigate("/create-new-event")}
          />
        ) : checkCreateNewEventPermissionByRole === "lock" ? (
          <Button
            label="Event"
            variant="outlined"
            color="hoverYellowBorder"
            disable={true}
            icon={
              <IconButton
                icon={<FiLock className="c-gray f16" />}
                content="Upgrade to get access"
                customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                tooltipPlacement="top"
              />
            }
          />
        ) : null}

        {checkCreateInterviewPermissionByRole === "show" ? (
          <Button
            label="Candidate Interview"
            variant="outlined"
            icon={<HiPlus />}
            color="hoverYellowBorder"
            onClick={() => navigate("/recruiting/schedule-interview")}
          />
        ) : checkCreateInterviewPermissionByRole === "lock" ? (
          <Button
            label="Candidate Interview"
            icon={
              <IconButton
                icon={<FiLock className="c-gray f16" />}
                content="Upgrade to get access"
                customClass="adjustThePadding lockGlobalBtn cultureditbtn border-0"
                tooltipPlacement="top"
              />
            }
            variant="outlined"
            color="hoverYellowBorder"
            disable={true}
          />
        ) : null}
      </div>

      <Tabs
        defaultActiveKey="ALL"
        transition={false}
        id="noanim-tab-example"
        className={`${globalStyles.tabsVariant_one} workspacelists_appcss`}
        onSelect={(e) => setEventFilters({ ...eventFilters, status: e ?? "ALL" })}
      >
        {["ALL", EventStatus.UPCOMING, EventStatus.ARCHIVED].map((statusKey) => (
          <Tab
            key={statusKey}
            eventKey={statusKey}
            title={statusKey === "ALL" ? "All" : statusKey.charAt(0) + statusKey.slice(1).toLowerCase()}
            className={globalStyles.tabsVariant_one_tabContent}
          >
            <SkeletonLoading
              loaded={status === "pending" ? false : true}
              loader={<UserListLoader />}
            >
              <Row>
                <Col md={10}>
                  <Row>
                    {events?.length ? (
                      events.map((event: any) => (
                        <Col md={6} key={event?._id} className="py-2">
                          <DetailCard
                            cardTitle={event?.title}
                            description={event?.description}
                            date={event?.meta?.startDate}
                            mainImage={event?.meta?.attachment[0]}
                            time={event?.meta?.startDate}
                            usersList={event?.users}
                            page="event"
                            id={event?._id}
                          />
                        </Col>
                      ))
                    ) : (
                      <p className="f24">No Events</p>
                    )}
                  </Row>
                </Col>
                <Col md={2}>
                  <div className="dflexCenter">
                    <DatePicker
                      selected={eventFilters.month}
                      onChange={(date: Date) => setEventFilters({ ...eventFilters, month: date })}
                      dateFormat="MMMM"
                      showMonthYearPicker
                      className={`${Styles.selector_outline}`}
                    />
                    <DatePicker
                      selected={eventFilters.year}
                      onChange={(date: Date) => setEventFilters({ ...eventFilters, year: date })}
                      showYearPicker
                      dateFormat="yyyy"
                      className={`${Styles.selector_outline}`}
                    />
                  </div>
                </Col>
              </Row>
            </SkeletonLoading>
          </Tab>
        ))}
      </Tabs>
    </>
  );
};

export default Index;
