// src/components/AddProspectsModal.tsx
import { useState } from "react";
// Styles
import Styles from "./style.module.scss";
// Components
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Heading from "src/components/common/Heading";
import Button from 'src/components/common/Button'
import { useParams } from "react-router-dom";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";

interface IAddProspectsModal {
  show: boolean;
  setShow: (param: boolean) => void;
  onDataFromChild?: any;
}

const AddProspectsModal = ({
  show,
  setShow,
  onDataFromChild,
}: IAddProspectsModal) => {

  const [selectedPosition, setSelectedPosition] = useState<string | null>(null);
  const { id: player_id } = useParams<{ id: string }>();
  const [isLoading, setIsLoading] = useState(false);

  const { addProspects } = useSportsRecruitment();

  const handleClose = () => {
    setShow(false);
  };

  const onSubmit = async (event: React.FormEvent) => {
    setIsLoading(true);
    event.preventDefault();
    if (!selectedPosition) return;

    const body = {
      positionId: selectedPosition,
      playerId: player_id
    };
    await addProspects(body)
    setIsLoading(false);
  };
  const handlePositionChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedPosition(event.target.value);
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      dialogClassName={`${Styles.width_550}`}
      contentClassName={`${Styles.modalBody}`}
    >
      <Modal.Header closeButton>
        <Form.Label className="fw-bold" htmlFor="name">
          <Heading label="Add a Prospect" variant="heading2" customClasses="graphik-reg"/>
        </Form.Label>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={onSubmit}>
          <div className={`${Styles.postInput}`}>
            <Form.Label className="fw-bold my-1" htmlFor="folder_name">
              <Heading label="Select Open Position" variant="heading3" customClasses="graphik-reg"/>
            </Form.Label>
            <Form.Select
              aria-label="Select Position"
              onChange={handlePositionChange}
              value={selectedPosition || ''}
              className={Styles.positionSelector}
            >
              <option value="">Select Position</option>
              {onDataFromChild?.positions?.map((position: any) => (
                <option key={position?._id} value={position?._id}>
                  {position?.positionTitle}
                </option>
              ))}
            </Form.Select>
          </div>

          <div className={Styles.uploadPostBtn}>
            <Button
              label={!isLoading ? "Add to List" : "Adding..."}
              type="submit"
              customClasses={`${Styles.postBtn} mt-3`}
            />
          </div>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default AddProspectsModal;
