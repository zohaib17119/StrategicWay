import { lazy , useState, useEffect } from 'react';
import { Col, Modal, Row, Form } from 'react-bootstrap';
import Button from '../../../components/common/Button';
import InputField from '../../../components/common/Form/InputField';
import Heading from '../../../components/common/Heading';
import { useInboxChat } from 'src/hooks/form/useInboxChat';
const SelectOne = lazy(
  () => import('../../../components/common/Form/SelectOne')
);
import Styles from '../styles.module.scss';
import { useAppSelector } from 'src/store';
import { ISubSpaceChatList } from 'src/types';
import { IWsChatParticipants } from 'src/types/workspace';
import { generateUniqueId } from 'src/utils/uniqueId';
import uniqBy from 'lodash/uniqBy';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from 'src/hooks/useAuth';

interface ICreateSubSpaceModal {
  show?: boolean;
  setShow?: (param: boolean) => void;
  workspaceId?: string;
}

const CreateSubSpaceModal = ({
  show,
  setShow,
  workspaceId,
}: ICreateSubSpaceModal) => {
    const { permission, user } = useAuth();
  const {
    subSpaceAdd: {
      control,
      handleSubmit,
      register,
      setValue,
      clearErrors,
      formState: { errors },
    },
    createSubSpace,
  } = useInboxChat();

  const dropdownWorkspaces = useAppSelector(
    (state) => state.Workspace.dropdownWorkspaces
  );
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [selectedUser, setSelectedUser] = useState([]);
  const [selectedWSId, setSelectedWSId] = useState(workspaceId);
  const [workspaceUsers, setWorkspaceUsers] = useState<IWsChatParticipants[]>(
    []
  );
  const currentChatWSData = useAppSelector(
    (state) => state.Workspace.currentChatWSData
  );
useEffect(()=>{
  console.log("selectedWSId",selectedWSId)
},[selectedWSId])
  const navigate = useNavigate();


  const fetchWorkspaces = async () => {
    const myWorkspaces = dropdownWorkspaces;
    if (myWorkspaces?.length && workspaceId) {
      const findCurrentWorkspace = myWorkspaces?.filter(
        (info) => info?._id == workspaceId
      );
      setSelectedWorkspace(findCurrentWorkspace[0]);
      setValue('workspace', findCurrentWorkspace[0]?._id);
    }
  };

  useEffect(() => {
    if (!currentChatWSData) return;
    const participants = currentChatWSData.participants;
    setWorkspaceUsers(participants || []);
  }, [currentChatWSData]);



  const onSubmit = async (data) => {
    console.log("aya idhar",data)
    if (!selectedWSId) {
      return;
    }
    console.log("aya idhar ya idhar")

    const selectedUserIds = selectedUser.map((user) => user._id);

    const createSubSpacePayload: ISubSpaceChatList = {
      admins: [user?._id],
      id: generateUniqueId(10),
      name: data?.subspaceName,
      participants: uniqBy([...selectedUserIds, user?._id], id => id),
      workspaceId: selectedWSId,
      createdBy: user._id,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      businessId: user.businessId,
      lastSentMessage: null,
      type: 'subspace',
    };

    await createSubSpace(createSubSpacePayload);

    onPopupClose();

    toast.success("Subspace created successfully");

    navigate(`/messages/workspaces/${createSubSpacePayload?.workspaceId}/subspaces/${createSubSpacePayload?.id}`, {
      state: {
        info: "subSpaceChat",
        createSubSpacePayload
      },
    });


  };

  const clearFormErrors = () => {
    clearErrors('workspace');
    clearErrors('subspaceName');
    clearErrors('subspaceMembers');
    setSelectedWorkspace(null);
    setSelectedUser([]);
    setWorkspaceUsers([]);
    setSelectedWSId(null);
  };

  const onPopupClose = () => {
    setShow(false);
    clearFormErrors();
    setValue('subspaceName', '');
    setValue('workspace', '');
    setValue('subspaceMembers', '');
  };

  useEffect(() => {
    fetchWorkspaces();
  }, [show]);

  const wsOtherUsers = workspaceUsers.filter(
    (wsUser) => wsUser._id !== user?._id
  );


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
          <Form onSubmit={handleSubmit(async (data) => await onSubmit(data))}>
            <Form.Group as={Col} md="12" className="my-1">
              <SelectOne
                {...register('workspace', { required: true })}
                value={selectedWorkspace}
                placeholder="Select Workspace"
                options={dropdownWorkspaces}
                disabled={selectedWSId ? true : false}
                onChange={(e: any) => {
                  setSelectedWorkspace(e);
                  setValue('workspace', e?._id);
                }}
                variant="squared"
                customClasses="addSpacesModal"
              />
              {errors.workspace && (
                <p className={Styles.errorMsg}>
                  <Form.Control.Feedback type="invalid">
                    Please select a workspace
                  </Form.Control.Feedback>
                </p>
              )}
            </Form.Group>
            <Row>
              <Col md={11}>
                <Heading label="Subspace Name" variant="heading-f24" />
                <InputField
                  varaint="borderBottom"
                  control={control}
                  name="subspaceName"
                  placeholder="Enter Subspace Name"
                  customClass="adjustThePlaceholderStyle"
                />
              </Col>
              <Col md={12}>
                <Form.Group className="my-1">
                  <Heading
                    label="Identify Team Members"
                    variant="heading-f24"
                  />
                  <SelectOne
                    {...register('subspaceMembers', { required: true })}
                    value={selectedUser}
                    placeholder="Search users"
                    options={wsOtherUsers}
                    onChange={(e: any) => {
                      setSelectedUser(e);
                      setValue('subspaceMembers', e[0]?._id);
                      clearErrors('subspaceMembers');
                    }}
                    multiple={true}
                    variant="bottomOutline"
                    customClasses="addSpacesModal"
                  />
                  {errors.subspaceMembers && (
                    <p className={Styles.errorMsg}>
                      <Form.Control.Feedback type="invalid">
                        Please select members
                      </Form.Control.Feedback>
                    </p>
                  )}
                </Form.Group>
              </Col>
              <Col md={12}>
                <div className="text-right mt-4">
                  <Button
                    label="Create"
                    variant="filled"
                    size="medium"
                    color="secondary"
                    type="submit"
                    customClasses="createButtonStyling"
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

export default CreateSubSpaceModal;
