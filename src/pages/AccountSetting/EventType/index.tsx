import { lazy, useEffect, useState } from "react";
import { Col, Row, } from "react-bootstrap";
import Styles from "./styles.module.scss";
const CommonModal = lazy(() => import("src/components/Modals/CommonModal"));
import { useAuth } from "src/hooks/useAuth";
import EventTypeModalBody, { IEventTypeModalFor } from "./EventTypeModalBody";
import { useEvent } from "src/hooks/form/useEvent";
import { EventTypesEnums } from "src/schema/event";

const WebinarEventImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/WebinarEvent.png'
const OneOnOneEventImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/OneOnOneEvent.png'
const GroupEventImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/GroupEvent.png'


const EventTypePage = () => {

  const {
    getEventTypes,
    store: { eventTypes, status }
  } = useEvent(null)

  const [showEventTypeModal, setShowEventTypeModal] = useState(false);
  const [modalFor, setModalFor] = useState<IEventTypeModalFor>("create");
  const [selectedEventType, setSelectedEventType] = useState(null);


  const createEventType = () => {
    setModalFor("create");
    setSelectedEventType(null);
    setShowEventTypeModal(true);
  };

  const editEventType = (id: string) => {
    setModalFor("update");
    setSelectedEventType(id);
    setShowEventTypeModal(true);
  };

  const deleteEventType = (id: string) => {
    setModalFor("delete");
    setSelectedEventType(id);
    setShowEventTypeModal(true);
  };

  useEffect(() => {
    getEventTypes();
  }, []);


  return (
    <div>
      <button
        className="c-primary f20 mt-3"
        type="button"
        onClick={() => createEventType()}
      >
        + Add New Event Type
      </button>

      <div>
        <Row className={`${Styles.headRowMain} align-items-center py-2 mt-4`}>
          <Col md={4}>
            <p className="f20">
              Title
            </p>
          </Col>
          <Col md={4}>
            <p className="f20">
              Layout
            </p>
          </Col>
        </Row>
        <ul className={Styles.listMain}>
          {eventTypes?.length
            ? eventTypes?.map((ele) => {
              return (
                <li className="py-3" key={ele?._id}>
                  <Row className="align-items-center">
                    <Col md={4}>
                      <p className="f20 graphik-reg">
                        {ele?.title}
                      </p>
                    </Col>
                    <Col md={4}>
                      {
                        ele?.layoutType === EventTypesEnums.WEBINAR ?
                          <img fetchPriority="high" decoding="async"src={WebinarEventImg} alt="layout" />
                          : ''
                      }
                      {
                        ele?.layoutType === EventTypesEnums.ONEONONE ?
                          <img fetchPriority="high" decoding="async"src={OneOnOneEventImg} alt="layout" />
                          : ''
                      }
                      {
                        ele?.layoutType === EventTypesEnums.GROUP ?
                          <img fetchPriority="high" decoding="async"src={GroupEventImg} alt="layout" />
                          : ''
                      }
                    </Col>
                    <Col md={4}>
                      <div className="dflexCenter justify-content-end gap-4">
                        <span
                          className="px-2 c-primary graphik-semibold  f20  cursor-pointer"
                          onClick={() =>
                            editEventType(ele?._id)
                          }
                        >
                          Edit
                        </span>
                        <span
                          className="px-2 c-secondary graphik-semibold  f20  cursor-pointer"
                          onClick={() =>
                            deleteEventType(ele?._id)
                          }
                        >
                          Delete
                        </span>
                      </div>
                    </Col>
                  </Row>
                </li>
              );
            })
            : ""}
        </ul>
      </div>
      <CommonModal
        show={showEventTypeModal}
        setShow={(e) => setShowEventTypeModal(e)}
        Component={
          <EventTypeModalBody
            onHide={() => setShowEventTypeModal(false)}
            modalFor={modalFor}
            eventTypeId={selectedEventType}
          />
        }
      />
    </div>
  );
};

export default EventTypePage;
