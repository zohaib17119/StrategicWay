import { useState } from "react";
import Button from 'src/components/common/Button'
import Modal from "react-bootstrap/Modal";
import { PiCopySimpleLight } from "react-icons/pi";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";

interface ICreateEvent {
  Meetinglink?: string;
  Password?: string | number;
  heading?: string;
  btnText?: string;
  Proceed?: () => void;
  show?: boolean;
  onHide?: any;
  setShow: (param: boolean) => void;
}

const InstantMeeting = ({ Meetinglink, heading, btnText, Password, Proceed, show, setShow, }: ICreateEvent) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const normalizedPassword = Password != null ? String(Password) : "";
  const hasPassword = Boolean(normalizedPassword);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleCopyLink = () => {
    copyToClipboard(`${window.location.origin}${Meetinglink}`)
    setCopiedLink(true)
    setTimeout(() => {
      setCopiedLink(false);
    }, 1000);
  };

  const handleCopyPassword = () => {
    if (!hasPassword) return;
    copyToClipboard(normalizedPassword);
    setCopiedEmail(true);
    setTimeout(() => {
      setCopiedEmail(false);
    }, 1000);
  };

  return (
    <Modal
      show={show}
      onHide={() => setShow(false)}
      contentClassName="py-5 px-4 modal-550px"
      dialogClassName="modal-550px"
      centered
      closeButton
    >
      <Modal.Header closeButton>
        <Heading label={heading} variant="heading1" />
      </Modal.Header>
      <Modal.Body className="w-100">
        <div className="mb-4" >
          <Heading label="Meeting ID" customClasses="f24" />
          <div className="d-flex align-items-center justify-content-between">
            <p className="c-primary f20 graphik-reg">{`${`${window.location.origin}${Meetinglink}`}`}</p>
            <div className={`text-center ${Styles.CopiedBtn}`}>
              <span className={Styles.copyicon} onClick={() => handleCopyLink()} >
                {copiedLink ? ( "Copied!" ) : ( <PiCopySimpleLight className={Styles.CopyIcon} /> )}
              </span>
            </div>
          </div>
        </div>
        {hasPassword && (
          <div className="mb-4" >
            <Heading label="Password" customClasses="f24" />
            <div className="d-flex align-items-center justify-content-between">
              <p className="f20 graphik-reg">{normalizedPassword}</p>
              <div className={`text-center  ${Styles.CopiedBtn}`}>
                <span className={Styles.copyicon} onClick={() => handleCopyPassword()}>
                  {copiedEmail ? ( "Copied!" ) : ( <PiCopySimpleLight className={Styles.CopyIcon} /> )}
                </span>
              </div>
            </div>
          </div>
        )}
        <div className="d-flex justify-content-end">
          <Button label={btnText} onClick={Proceed} size="learning" />
        </div>
      </Modal.Body>
    </Modal>
  );
};
export default InstantMeeting;
