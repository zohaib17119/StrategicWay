import React, { lazy, useEffect } from "react";
import { Form, Col, Modal, Row } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));
import Heading from 'src/components/common/Heading';
import Styles from "./styles.module.scss";

interface IPublishedCampaignsRequestPointsModal {
  show: boolean;
  setShow: (param: boolean) => void;
  handleClick: () => void;
}

const PublishedCampaignsRequestPointsModal = ({
  show,
  setShow,
  handleClick,
}: IPublishedCampaignsRequestPointsModal) => {
  const navigate = useNavigate();

  const handleClose = () => {
    setShow(false);
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    handleClick();
    handleClose();
  };

  const onCancel = () => {
    handleClose();
  };
  const { control, watch, setValue } = useForm({
    mode: "onChange",
  });
  const watchedFieldValue = watch("dollars");

  const onSave = () => {
    navigate("/add-points");
  };
  useEffect(() => {
    const inputDollars = watchedFieldValue;
    const calculatedPoints = inputDollars ? Number(inputDollars) * 100 : "";
    setValue("points", calculatedPoints.toString());
  }, [watchedFieldValue]);
  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      contentClassName={`${Styles.modalBody}`}
    >
      <Modal.Header closeButton></Modal.Header>
      <Modal.Body>
        <div className={Styles.mainHEading}>
          <Heading variant="heading2" label="Points Converter" />
        </div>
        <section>
          <Form>
            <Heading
              variant="heading5"
              label="Convert Dollars into the points"
            />
            <Row>
              <Col md={6}>
                <Row className="align-items-center">
                  <Col md={3} className="text-center">
                    <h6>Dollars: </h6>
                  </Col>
                  <Col md={11}>
                    <InputField
                      control={control}
                      placeholder="1$"
                      type="number"
                      varaint="borderBottom"
                      name={"dollars"}
                    />
                  </Col>
                </Row>
              </Col>
              <Col md={6}>
                <Row className="align-items-center">
                  <Col md={3} className="text-center">
                    <h6>Points: </h6>
                  </Col>
                  <Col md={11}>
                    <InputField
                      control={control}
                      type="number"
                      placeholder="100 points"
                      varaint="borderBottom"
                      name={"points"}
                      disabled={true}
                    />
                  </Col>
                </Row>
              </Col>
            </Row>

            <Heading
              customClasses="colorgray"
              variant="heading6"
              label="Note: If you don't have points you can add points by clicking on the below button"
            />

            <div className={Styles.uploadPostBtn}>
              <Button
                label="Cancel"
                type="button"
                color="secondary"
                customClasses={`${Styles.postBtn}`}
                onClick={onCancel}
              />
              <Button
                label="Add Points"
                type="submit"
                customClasses={`${Styles.postBtn}`}
                onClick={onSave}
              />
            </div>
          </Form>
        </section>
      </Modal.Body>
    </Modal>
  );
};

export default PublishedCampaignsRequestPointsModal;
