import { useEffect } from "react";
import Styles from "./styles.module.scss";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'
import { useNavigate, useParams } from "react-router-dom";
import { useEvent } from "src/hooks/form/useEvent";
import HMSConferenceRoom from "src/components/HMSConfrenceRoom";
import { useAuth } from "src/hooks/useAuth";
import { use100Ms } from "src/hooks/use100Ms";
import SkeletonLoading from "src/components/SkeletonLoading";
import EventLoader from "src/components/SkeltonLoaders/EventLoader";
import { EventTypesEnums } from "src/schema/event";
import { HMSPrebuilt } from "@100mslive/roomkit-react";

const EventDetail = () => {  
  const {  isConnected, joinCall, leaveRoom } = use100Ms();
  const navigate = useNavigate();

  const {
    store: { event, roomToken, status },
    getEventDetail,
    joinEvent,
  } = useEvent(null);
  const { eventId } = useParams();
    const { user } = useAuth();
  

  useEffect(() => {
    joinEvent(eventId);
  }, []);
  useEffect(() => {
    if (roomToken) {
      joinCall(user.firstName + " " + user.lastName, roomToken, {}, true); // Enable video for events
    }
  }, [roomToken]);
  useEffect(() => {
    if (isConnected) getEventDetail(eventId);
  }, [isConnected]);


  const leaveEvent = () => {
    leaveRoom()
    .then(() => {
      navigate('/events')
    })
  }

  return (
    <>
      <SkeletonLoading
        loaded={status === "pending" && !roomToken ? false : true}
        loader={<EventLoader />}
      >
        <Heading
          label={event?.title}
          variant="heading2"
          customClasses="text-capitalize mt-2"
        />
        {/* <p className='f16'>Hosted By <span className='c-primary'>{event?.roleUser?.host[0].first_name + " " + event?.roleUser?.host[0].last_name}</span> </p> */}
        <p className="f16">
          <span>Hosted By </span>
          <span className="c-primary">
            {event?.host?.firstName + " " + event?.host?.lastName}
          </span>
        </p>
        {
          event?.eventType?.layoutType === EventTypesEnums.WEBINAR && roomToken ?
          <div className={Styles.webinarDivMain}>
            <HMSPrebuilt  authToken={roomToken} onLeave={() => console.log("leave event")}  />
          </div>
          : 
          <HMSConferenceRoom meetingType="event"/>
        }
        <div>
          <Button label="Leave quietly" variant="secondary" onClick={leaveEvent} />
        </div>

      </SkeletonLoading>
    </>
  );
};

export default EventDetail;
