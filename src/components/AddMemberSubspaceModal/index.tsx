import { lazy, useState } from "react";
import { Col, Modal, Row, Form } from "react-bootstrap";
import Button from "../common/Button";
import Heading from "../common/Heading";
const SelectOne = lazy(() => import("../common/Form/SelectOne"));

interface IAddMemberSubspaceModal {
  show?: boolean;
  setShow?: (param: boolean) => void;
  currentWorkspaceUsers?: any[];
  currentSubspaceParticipantsId?: any[];
  chatId?: string;
  workspaceId?: string;
  workspaceInfo?: any;
}

const AddMemberSubspaceModal = ({
  show,
  setShow,
  currentWorkspaceUsers = [],
  currentSubspaceParticipantsId = [],
  chatId = "",
  workspaceId = "",
  workspaceInfo,
}: IAddMemberSubspaceModal) => {
  const [selectedUser, setSelectedUser] = useState([]);

  const clearFormErrors = () => {
    setSelectedUser([]);
  };
  const onPopupClose = () => {
    setShow(false);
    clearFormErrors();
  };
  return (
    <>
      <Modal
        show={show}
        onHide={() => onPopupClose()}
        aria-labelledby="contained-modal-title-vcenter"
        centered
      >
        <Modal.Header closeButton></Modal.Header>
        <Modal.Body>
          <Form >
            <Row>
              <Col md={12}>
                <Form.Group as={Col} md="12" className="my-1">
                  <Heading label="Add Team Members" />
                  <SelectOne
                    value={selectedUser}
                    placeholder="Search users"
                    options={currentWorkspaceUsers}
                    onChange={(e: any) => {
                      setSelectedUser(e);
                    }}
                    multiple={true}
                    variant="bottomOutline"
                    customClasses="rewardSearch"
                  />
                 
                </Form.Group>
              </Col>
              <Col md={12}></Col>
              <Col md={12}>
                <div className="text-right">
                  <Button
                    label="Create"
                    variant="filled"
                    color="secondary"
                    type="submit"
                  />
                </div>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default AddMemberSubspaceModal;
