import Modal from "react-bootstrap/Modal";
import Button from 'src/components/common/Button'
import Styles from "./styles.module.scss";

interface ICoursePreviewModal {
  show: boolean;
  imgSrc?: string;
  setShow: (param: boolean) => void;
  handleClick?: (data: object) => void;
}

const CoursePreviewModal = ({
  show,
  setShow,
  imgSrc,
  handleClick,
}: ICoursePreviewModal) => {

  const handleClose = () => {
    setShow(false);
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      aria-labelledby="example-modal-sizes-title-lg"
      className="preview-avatar"
      size="xl"
    >
      <Modal.Header closeButton></Modal.Header>
      <Modal.Body>
        <div className={Styles.Video}>
          <img
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
            src={imgSrc ? imgSrc : "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/avatar ai.jpeg"}
            alt="robi"
          />

          {/* <div className={Styles.BtnWrap}>
            <Button label="Start" size="learning" />
          </div> */}
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default CoursePreviewModal;
