/* eslint-disable @typescript-eslint/no-explicit-any */
import { Col, Form, Modal } from "react-bootstrap";
import Tags from "src/components/Tags";
import "./styles.css";
import Button from 'src/components/common/Button'

const ScheduleInterviewRecruitmentModal = (props: any) => {
  const {
    hostInfo,
    candidateInfo,
    emailInfo,
    setEmailInfo,
    setScheduleInterviewPayload,
    scheduleInterviewPayload,
    sendEmail,
  } = props;
  return (
    <Modal
      {...props}
      size="lg"
      dialogClassName="modal-1000px"
      contentClassName="custom-content-class interviewScheduleModal"
      centered
      closeButton
    >
      <Modal.Body>
        <div className="row">
          <div className="col-md-12">
            <div className="row">
              <div className="col-md-2 text-center py-4">
                <h6>To</h6>
              </div>
              <div className="col-md-10">
                <Form.Group
                  as={Col}
                  md="12"
                  className="text-left customTagStyleForScheduleINterview"
                  controlId="emailValidation"
                >
                  <Tags
                    tags={candidateInfo}
                    name="email"
                    placeholder="Add Email"
                    customInputClasses={"customTagInputForScheduleInterview"}
                    customTagClasses={"customTagsForScheduleInterview"}
                    autofocus={false}
                    handleAddition={(value) =>
                      setScheduleInterviewPayload((prevState) => {
                        const currentPayload = { ...prevState };
                        currentPayload["email"] = value;
                        return currentPayload;
                      })
                    }
                    beforeAddValidate={
                      scheduleInterviewPayload?.email?.length == 1 ? true : false
                    }
                  />
                  <Form.Control.Feedback type="invalid">
                    Please enter a valid email
                  </Form.Control.Feedback>
                </Form.Group>
              </div>
            </div>
          </div>
          {props.externalEmails?.length > 0 && (
            <div className="col-md-12">
              <div className="row">
                <div className="col-md-2 text-center py-4">
                  <h6>External</h6>
                </div>
                <div className="col-md-10">
                  <Form.Group
                    as={Col}
                    md="12"
                    className="text-left customTagStyleForScheduleINterview"
                    controlId="externalEmailValidation"
                  >
                    <Tags
                      tags={props.externalEmails}
                      name="externalEmails"
                      placeholder="Add External Email"
                      customInputClasses={"customTagInputForScheduleInterview"}
                      customTagClasses={"customTagsForScheduleInterview"}
                      autofocus={false}
                      handleAddition={(value) =>
                        props.setScheduleInterviewPayload((prevState) => {
                          const currentPayload = { ...prevState };
                          currentPayload["externalEmails"] = value;
                          return currentPayload;
                        })
                      }
                      beforeAddValidate={ props.scheduleInterviewPayload?.externalEmails?.length == 1 ? true : false }
                    />
                    <Form.Control.Feedback type="invalid">
                      Please enter a valid email
                    </Form.Control.Feedback>
                  </Form.Group>
                </div>
              </div>
            </div>
          )}
          <div className="col-md-12">
            <div className="row">
              <div className="col-md-2 text-center py-4">
                <h6>Cc</h6>
              </div>
              <div className="col-md-10">
                <Form.Group
                  as={Col}
                  md="12"
                  className="text-left customTagStyleForScheduleINterview"
                  controlId="emailValidation"
                >
                  <Tags
                    tags={hostInfo}
                    name="email"
                    placeholder="Add Email"
                    customInputClasses={"customTagInputForScheduleInterview"}
                    customTagClasses={"customTagsForScheduleInterview"}
                    autofocus={false}
                    handleAddition={(value) =>
                      setScheduleInterviewPayload((prevState) => {
                        const currentPayload = { ...prevState };
                        currentPayload["cc"] = value;
                        return currentPayload;
                      })
                    }
                    beforeAddValidate={
                      scheduleInterviewPayload?.cc?.length == 1 ? true : false
                    }
                  />
                  <Form.Control.Feedback type="invalid">
                    Please enter a valid email
                  </Form.Control.Feedback>
                </Form.Group>
              </div>
            </div>
          </div>
          <div className="col-md-12">
            <div className="row">
              <div className="col-md-2 text-center py-4">
                <h6>Bcc</h6>
              </div>
              <div className="col-md-10">
                <Form.Group
                  as={Col}
                  md="12"
                  className="text-left customTagStyleForScheduleINterview"
                  controlId="emailValidation"
                >
                  <Tags
                    tags={hostInfo}
                    name="email"
                    placeholder="Add Email"
                    customInputClasses={"customTagInputForScheduleInterview"}
                    customTagClasses={"customTagsForScheduleInterview"}
                    autofocus={false}
                    handleAddition={(value) =>
                      setScheduleInterviewPayload((prevState) => {
                        const currentPayload = { ...prevState };
                        currentPayload["cc"] = value;
                        return currentPayload;
                      })
                    }
                    beforeAddValidate={
                      scheduleInterviewPayload?.cc?.length == 1 ? true : false
                    }
                  />
                  <Form.Control.Feedback type="invalid">
                    Please enter a valid email
                  </Form.Control.Feedback>
                </Form.Group>
              </div>
            </div>
          </div>
          <div className="col-md-12">
            <div className="row">
              <div className="col-md-2 text-center py-3">
                <h6>Subject</h6>
              </div>
              <div className="col-md-10">
                <input
                  type="text"
                  placeholder="Subject"
                  name="emailSubject"
                  onChange={(event) => {
                    const { value, name } = event.target;
                    setEmailInfo((previousEmailInfo) => {
                      return {
                        ...previousEmailInfo,
                        [name]: value,
                      };
                    });
                  }}
                  className="form-control custom-input-field"
                />
              </div>
            </div>
          </div>
          <div className="col-md-12 ">
            <div className="row">
              <div className="col-md-2 text-center py-2"></div>
              <div className="col-md-10">
                <textarea
                  rows={7}
                  cols={50}
                  name="emailContent"
                  placeholder="Enter email content"
                  value={emailInfo?.emailContent}
                  onChange={(event) => {
                    const { value, name } = event.target;
                    setEmailInfo((previousEmailInfo) => {
                      return {
                        ...previousEmailInfo,
                        [name]: value,
                      };
                    });
                  }}
                  className="form-control border-0 custom-input-area"
                ></textarea>
              </div>
            </div>
          </div>
          <div className="col-md-12  text-right">
            <Button
              label="Send Email"
              onClick={sendEmail}
              color="secondary"
              customClasses="addFontSizeAccToXD"
            />
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};
export default ScheduleInterviewRecruitmentModal;
