/* eslint-disable @typescript-eslint/no-explicit-any */
import Button from 'src/components/common/Button'
import { Modal } from "react-bootstrap";
import "./styles.css";

const ConfirmationModal = (props: any) => {
  const { title, confirmation, cancelLabel, okLabel, cancel, proceed, noteText, isLoadingStatus } = props;
  return (
    <Modal
      {...props}
      size="md"
      contentClassName="custom-content-class"
      closeButton
      centered
    >
      <Modal.Header className="text-center">
        <Modal.Title className="w-100">{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center w-100">{confirmation}
       {noteText && <p className="f12 c-secondary graphik-reg-i mt-4">{noteText}</p>}
      </Modal.Body>
      <Modal.Footer className="justify-content-center w-100">
        <Button
          variant="filled"
          label={cancelLabel}
          color="secondary"
          size="medium"
          type="button"
          onClick={cancel}
          disable={isLoadingStatus}
        />
        <Button
          variant="filled"
          label={okLabel}
          color="primary"
          size="medium"
          type="button"
          onClick={proceed}
          isLoading={isLoadingStatus}
        />
      </Modal.Footer>
    </Modal>
  );
};
export default ConfirmationModal;
