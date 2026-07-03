import { Modal } from "react-bootstrap";
import moment from "moment";
import Button from "src/components/common/Button";
import Styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";

interface IEventDetailModalProps {
  show: boolean;
  handleClose: () => void;
  event: any;
  handleStartMeeting: () => void;
}

const EventDetailModal = ({
  show,
  handleClose,
  event,
  handleStartMeeting,
  }: IEventDetailModalProps) => {
    
  return (
    <Modal
      show={show}
      dialogClassName={Styles.width750}
      contentClassName={Styles.contentBody}
      onHide={handleClose}
      centered
      className={Styles.eventDetailModal}
    >
      <Modal.Header closeButton className="align-items-baseline">
        <div className="text-center">
          <Modal.Title className="f28"> {event?.data?.meetingStatus == "ended" ? "Meeting has ended"  :  "Scheduled Meeting" } </Modal.Title>
        </div>
      </Modal.Header>
      <Modal.Body>
        <div className={`${Styles.EventDetailWrapper} d-flex gap-5`}>
          <div className={Styles.EventDetailLeftSide}>
            <Heading label="Date" variant="heading4" className="f24" />
            <p className="f20 graphik-reg mb-4">
              {moment(event.start).format("MMMM Do YYYY")}{" "}
            </p>
            <Heading label="Time" variant="heading4" className="f24" />
            <p className="f20 graphik-reg mb-4">
              {moment(event.start).format("h:mm a")}{" "}to{" "}
              {moment(event.end).format("h:mm a")}{" "}
            </p>
            <Heading label="Customer" variant="heading4" className="f24" />
            <p className="f20 graphik-reg mb-4"> {event?.data?.name} </p>
            {event?.data?.products?.length  && (
                <>
                    <Heading label="Product" variant="heading4" className="f24" />
                    <div className={Styles.productList}>
                    {event?.data?.products.map((product) => {
                        return(
                                <p className={`f20 graphik-reg`}> {product?.name} </p>
                            )
                        })
                    }
                    </div>
                </>
            )}
            
          </div>
          <div className={Styles.EventDetailRightSide}>
            {event?.data?.conversationSummary && (
              <>
                <Heading label="Conversation Recap" variant="heading4" className="f24" />
                <p className={`${Styles.EventDetails} f20 graphik-reg mb-4`}>
                    {event?.data?.conversationSummary}
                </p>
              </>
            )}
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button
          label={event?.data?.meetingStatus == "ended" ? "Close" : "Start Meeting" }
          variant="primary"
          size="learning"
          customClasses="f20 p-5"
          onClick={handleStartMeeting}
        />
      </Modal.Footer>
    </Modal>
  );
};

export default EventDetailModal;
