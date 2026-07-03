import { lazy, useEffect, useRef, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { CiCalendar } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));;

import "./style.scss";
import moment from "moment";
import { BsBell } from "react-icons/bs";

 const CalendarListMode = () => {
  const navigate = useNavigate();
  const [pageHeaderHeight, setPageHeaderHeight] = useState(0);
  const pageHeaderRef = useRef(null);

  useEffect(() => {
    const appTheme = JSON.parse(localStorage.getItem("appTheme"));
    const mainHeaderHeight = appTheme?.headerHeight || 120;
    setPageHeaderHeight(
      pageHeaderRef?.current?.offsetHeight + mainHeaderHeight + 20
    );
  }, []);

  return (
    <section>
      <Row ref={pageHeaderRef} className="UpcomingEventsMain">
        <Col sm={12} md={6} lg={6} xl={6}>
          <Heading customClasses="f40" label="Upcoming Events" />
        </Col>
        <Col
          className={`d-flex align-items-center justify-content-end`}
          sm={12}
          md={6}
          lg={6}
          xl={4}
        >
          {/* <WorkspaceParticipants /> */}
          <Button
            label="Calendar Mode"
            variant="outlined"
            customClasses="calendar_mode_btn ms-2"
            icon={
              <CiCalendar
                style={{ height: "20px", width: "20px" }}
                className={`c-black`}
              />
            }
            onClick={() => navigate("/calendar")}
          />
        </Col>
      </Row>

      <Row
        className={`overflow-y-auto`}
        style={
          pageHeaderHeight
            ? { maxHeight: `calc(100vh - ${pageHeaderHeight}px)` }
            : { maxHeight: "65vh" }
        }
      >
        <Col>
          {[1, 2, 3, 4, 5].map((row, row_index) => {
            return (
              <section className={`list_event_item`}>
                <span className={`event_time`}>{moment().format("h:MMa")}</span>

                <div className={`event_heading`}>
                  <h3 className="fw-semibold">
                    Multi Billionaire Mindset <br /> 2022
                  </h3>
                  <BsBell className="bell_icon" />
                </div>

                <div className={`events_avatar_block`}>
                  <RenderAvatar size="x-small" name={"Ken"} varaint="round" />
                  <RenderAvatar size="x-small" name={"Jenny"} varaint="round" />
                  <RenderAvatar size="x-small" name={"Peter"} varaint="round" />
                </div>
                <p className={`event_description`}>
                  W/ Sean E. Flynn, Judith J. Parnell, Evelyn D., Anna R.
                  Rodriguez, - Grab a pen and Join us! Hosted by Josh Jackson
                  the event will be hosting monthly sessions to keep everyone
                  quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                  ipsam voluptatem quia voluptas sit aspernatur aut odit aut
                  fugit, sed quia consequuntur magni dolores eos qui ratione
                  tatem sequi nesciunt. Neque porro quisquam est, qui dolorem
                  ipsum quia dolor sit amet, consectetur, adipisci velit, sed
                  quia non numquam eius modi tempora incidunt ut labore et
                  dolore magnam aliquam quaerat voluptatem.
                </p>

                <hr />
              </section>
            );
          })}
        </Col>
      </Row>
    </section>
  );
};

export default CalendarListMode;
