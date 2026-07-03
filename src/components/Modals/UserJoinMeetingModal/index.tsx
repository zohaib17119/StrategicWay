import Button from 'src/components/common/Button'
import Modal from "react-bootstrap/Modal";
import Heading from "src/components/common/Heading";
import RenderAvatar from "src/components/common/RenderAvatar";
import Styles from "./styles.module.scss"
interface ICreateEvent {
  userImg?: string;
  userName?: string;
  heading?: string;
  requestList?: any;
  Proceed?: any;
  show?: boolean;
  onHide?: any;
  setShow: (param: boolean) => void;
}

const UserJoinMeetingModal = ({ userImg, heading, requestList, userName, Proceed, show, setShow, }: ICreateEvent) => {

  return (
    <Modal
      show={show}
      onHide={() => setShow(false)}
      closeButton
      className="userJoinMeetingModal"
      centered
    >
      <Modal.Header closeButton>
        <Heading label={heading} variant="heading4" />
      </Modal.Header>
      <Modal.Body className="w-100">
        <div className={Styles.usersWrap}>
            {
              requestList?.peopleRequests?.length > 0 ? requestList?.peopleRequests?.map((request,index)=>{
                if (request?.status == 'accept' || request?.status == 'reject') return null;
                return (
                  <div className={Styles.userBox} key={index}>
                    <div className="mb-1" >
                      <div className="d-flex align-items-center gap-2">
                        <RenderAvatar
                        image={userImg}
                        name={request?.name}
                        varaint="round"
                        size="x-small-2"
                        />
                        <p>{request?.name}</p>
                      </div>
                    </div>
                    <div className={`d-flex justify-content-end ${Styles.userBtns}`}>
                      <Button label="Admit" customClasses="p-1 f14" onClick={()=> Proceed('accept',index)}  />
                      <Button label="Reject" customClasses="p-1 f14" onClick={()=> Proceed('reject',index)} color="secondary" />
                    </div>
                  </div>
                )
              }) : null
            }
          </div>
            <Button label="Close" onClick={()=> setShow(false)} color="secondary" />
      </Modal.Body>
    </Modal>
  );
};
export default UserJoinMeetingModal;
