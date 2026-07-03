import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import Button from 'src/components/common/Button'

import Styles from "./style.module.scss";

interface IWorkspaceJoinModal {
  show: boolean;
  setShow: (param: boolean) => void;
  handleClick: () => void;
}

const WorkspaceJoinModal = ({
  show,
  setShow,
  handleClick,
}: IWorkspaceJoinModal) => {

  const [showReadyContent, setShowReadyContent] = useState(false);

  const handleClose = () => {
    setShow(false);
    setShowReadyContent(false);
  };

  const onSubmit = (event: any) => {
    event.preventDefault();
  };

  const startRecording = () => {
    handleClick();
    handleClose();
    setShowReadyContent(false);
  };

  useEffect(() => {
    return () => {};
  }, []);

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      dialogClassName={`${
        showReadyContent ? Styles.width_721 : Styles.width_500
      }`}
      contentClassName={`${Styles.modalBody}`}
    >
      <Modal.Header className="pb-1" closeButton>
        <Modal.Title>
          {showReadyContent
            ? "Make sure everyone is ready."
            : "Record Workspace Meeting"}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body onSubmit={onSubmit} className="p-10">
        <div>
          <p className={`${Styles.recordContent} my-4 `}>
            {showReadyContent
              ? "You should obtain consent to record this meeting by all participants, including external guests and those who join late."
              : "This recording will be saved as a video file in this workspace."}
          </p>
        </div>

        <form>
          <div
            className={`${Styles.uploadPostBtn} d-flex align-items-center justify-content-end`}
          >
            <Button
              label="Cancel"
              onClick={() => handleClose()}
              size="medium"
              variant="outlined"
              customClasses={`secondary`}
            />

            {showReadyContent ? (
              <Button
                label="Start"
                size="medium"
                style={{ width: "87px" }}
                customClasses={`secondary`}
                onClick={() => startRecording()}
              />
            ) : (
              <Button
                label="Start Recording"
                size="medium"
                style={{ minWidth: "165px" }}
                customClasses={`secondary`}
                onClick={() => setShowReadyContent(true)}
              />
            )}
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default WorkspaceJoinModal;
