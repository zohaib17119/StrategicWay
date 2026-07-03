/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRef, useState } from "react";
import { Modal, Row, Col, Form } from "react-bootstrap";
import Button from 'src/components/common/Button'
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import "./styles.css";

const MeetingPasswordModal = (props: any) => {
  const { proceed } = props;
  let meetingForm = useRef<HTMLFormElement | null>(null);
  const [inputType, setInputType] = useState('password');
  const [meetingCredentialFromFields, setMeetingCredentialFromFields] =
    useState(null);
  const [validated, setValidated] = useState(false);
  const changeHandlerForInput = (event) => {
    const { value, name } = event.target;
    setMeetingCredentialFromFields((previousValues) => {
      return {
        ...previousValues,
        [name]: value,
      };
    });
  };
  const handleSubmit = async (event) => {
    const form = event.currentTarget;
    event.preventDefault();
    event.stopPropagation();
    if (form.checkValidity() === false) {
      setValidated(true);
    } else {
      let payload = { ...meetingCredentialFromFields };
      proceed(payload);
    }
  };
  return (
    <Modal
      {...props}
      size="md"
      contentClassName="custom-content-class"
      closeButton
    >
      <Modal.Header className="text-center" closeButton>
        <Modal.Title className="w-100">Meeting Credential</Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center w-100">
        <Form
          className={`needs-validation`}
          noValidate
          validated={validated}
          onSubmit={handleSubmit}
          ref={meetingForm}
        >
          <Row className={"mb-3"}>
            <Form.Group
              as={Col}
              md="12"
              className="text-left my-2 position-relative password-input-field"
              controlId="passwordValidation"
            >
              <Form.Label className="fieldLabel">Meeting Password</Form.Label>
              <Form.Control
                required
                type={inputType}
                placeholder="Enter meeting password"
                className="form-control"
                name="password"
                onChange={(event) => changeHandlerForInput(event)}
              />
              {inputType === "password" ? (
                <span
                  onClick={() => setInputType("text")}
                  className="cursor-pointer"
                >
                  <AiOutlineEye />
                </span>
              ) : (
                <span
                  onClick={() => setInputType("password")}
                  className="cursor-pointer"
                >
                  <AiOutlineEyeInvisible />
                </span>
              )}
              <Form.Control.Feedback type="invalid">
                Please enter meeting password
              </Form.Control.Feedback>
            </Form.Group>
          </Row>
          <Row className="my-2">
            <Form.Group
              as={Col}
              md="12"
              sm="12"
              className="text-right submit-btn"
            >
              <Button
                variant="filled"
                label="Cancel"
                color="primary"
                size="medium"
                onClick={props.onHide}
                customClasses="documentSubmission"
              />
              <Button
                variant="filled"
                label="Proceed"
                color="secondary"
                size="medium"
                type="submit"
                customClasses="documentSubmission"
              />
            </Form.Group>
          </Row>
        </Form>
      </Modal.Body>
    </Modal>
  );
};
export default MeetingPasswordModal;
