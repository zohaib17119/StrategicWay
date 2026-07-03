/* eslint-disable @typescript-eslint/no-explicit-any */
import Button from 'src/components/common/Button'
import { Modal } from "react-bootstrap";
import "./styles.css";

const MeetingModal = (props: any) => {
  const { title, confirmation, okLabel, proceed } = props;
  return (
    <Modal
      {...props}
      size="lg"
      contentClassName="custom-content-class"
      closeButton
      centered
    >
      <Modal.Header className="text-center">
        <Modal.Title className="w-100">{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center w-100">{confirmation}</Modal.Body>
      <Modal.Footer className="justify-content-center w-100">
        <Button
          variant="filled"
          label={okLabel}
          color="secondary"
          size="medium"
          type="button"
          onClick={proceed}
        />
      </Modal.Footer>
    </Modal>
  );
};
export default MeetingModal;
