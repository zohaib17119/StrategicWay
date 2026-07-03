import { Modal, Row, Col } from "react-bootstrap";
import { useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import Button from 'src/components/common/Button'
import { useEvent } from "src/hooks/form/useEvent";
import InputField from "../common/Form/InputField";
import TextArea from "../common/TextArea";
import uploadToCloudinary from "src/utils/cloudinary";
import FileUploader from "../common/Form/FileUploader";
import ControlledRadioGroup from "../common/Form/ControlledRadioGroup";
import { EventRole, EventStatus, EventType, EventTypesEnums } from "src/schema/event";
import { IEvent, IEventTypeAPI, ISelectedInvitationUsers } from "src/types/event";
import { useAuth } from "src/hooks/useAuth";
import { eventPrivacy, eventStatusOptions } from "src/constants/event";
import { useLocation, useNavigate } from "react-router-dom";
import { useFeed } from "src/hooks/form/useFeed";
import SelectCustom from "../common/Form/SelectCustom";
import { toast } from "react-toastify";
import { IUser } from "src/types/auth";
import { Autocomplete, TextField } from "@mui/material";
import { useDispatch } from "react-redux";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import { getUsers } from "src/store/apps/auth";
import isEqual from "lodash/isEqual";

const WebinarEventImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/WebinarEvent.png'
const OneOnOneEventImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/OneOnOneEvent.png'
const GroupEventImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/GroupEvent.png'

interface ICreateNewPostModal {
  show: boolean;
  setShow: (param: boolean) => void
}


const CreateNewEventModal = ({ show, setShow }: ICreateNewPostModal) => {
  const dispatch = useDispatch<AppDispatch>();
  const userList = useAppSelector((state: RootState) => state.auth.userList);
  const total = useAppSelector((state: RootState) => state.auth.total);
  const {
    eventForm: {
      control, handleSubmit, watch
    },
    createEvent,
    getEventTypes,
    addEventType,
    store: { eventTypes, status } } = useEvent(null);
  const { user: currentUser } = useAuth()
  const navigate = useNavigate();
  const [selectedSpeakerUsers, setSelectedSpeakerUsers] = useState<IUser[]>([])
  const [selectedListenerUsers, setSelectedListenerUsers] = useState<IUser[]>([])
  const [selectedFile, setSelectedFile] = useState(null)
  const [selectError, setSelectError] = useState(false)
  const scheduleValue = watch("meta.status");
  const privacyValue = watch("meta.type");
  const { pathname } = useLocation();
  const [selectedEventType, setSelectedEventType] = useState<IEventTypeAPI | null>(null)
  const [selectedEventLayout, setSelectedEventLayout] = useState(EventTypesEnums.GROUP)
  const [IsInpEventTypeVis, setIsInpEventTypeVis] = useState(false)
  const [allUsers, setAllUsers] = useState<IUser[]>([]);
  const [currentPageForUserPaging, setCurrentPageForUserPaging] = useState(1);


  const handleClose = () => {
    setShow(false);
  }

  const getMoreUsers = () => {
    dispatch(getUsers({ page: currentPageForUserPaging, limit: 10 }));
  };

  const { getNewsFeed } = useFeed()
  const isSuccessfulResponse = (payload: unknown) => {
    const response = payload as { statusCode?: string; status?: number } | undefined;
    if (!response) return false;
    if (response.statusCode === "10000") return true;
    return typeof response.status === "number" && response.status >= 200 && response.status < 300;
  };

  const onSubmit = async (data: IEvent) => {
    if (!selectedEventType?._id) {
      return toast.error("Select Event Type")
    }
    const selectedSpeakerUserIds = selectedSpeakerUsers.map((user) => user?._id).filter(Boolean)
    const selectedListenerUserIds = selectedListenerUsers.map((user) => user?._id).filter(Boolean)
    const duplicatedInvites = selectedSpeakerUserIds.filter((id) => selectedListenerUserIds.includes(id))

    if (duplicatedInvites.length) {
      return toast.error("A user cannot be both Speaker and Listener")
    }

    if (data.meta.type === EventType.PRIVATE) {
      if (!selectedSpeakerUsers.length && !selectedListenerUsers.length) {
        setSelectError(true)
        return
      }
    }
    setSelectError(false)
    if (selectedFile?.name) {
      const response = await uploadToCloudinary(selectedFile);
      const url = response.url;
      data.meta.attachment = [url];
    }
    if ((selectedSpeakerUsers.length || selectedListenerUsers.length) && data.meta.type !== EventType.PUBLIC) {
      const selectedSpeakerIds: ISelectedInvitationUsers[] = selectedSpeakerUsers.map((user) => ({ userId: user._id, role: EventRole.speaker }))
      const selectedListenerIds: ISelectedInvitationUsers[] = selectedListenerUsers.map((user) => ({ userId: user._id, role: EventRole.listener }))
      data.meta.invite = [...selectedSpeakerIds, ...selectedListenerIds]
    }
    data.meta.host = {
      userId: currentUser?._id,
      role: EventRole.host
    }
    let resourceGroupId = null;
    if (pathname.includes("resource-group-page")) {
      resourceGroupId = pathname.split("/")[pathname.split("/").length - 2];
    }
    if (data.meta.status === "ONGOING") {
      data.meta.startDate = new Date().toISOString()
    }
    if (selectedEventType?._id) {
      data.meta.eventTypeId = selectedEventType?._id
    }
    await createEvent({ ...data, resourceGroupId }).then((res) => {
      if (isSuccessfulResponse(res?.payload)) {
        setShow(false);
        if (res?.payload?.data?.meta?.status === "ONGOING") {
          navigate(`/event-detail/${res?.payload?.data?._id}`)
        } else {
          getNewsFeed();
        }
      }
    })
  }


  const onSaveOption = (option: string) => {
    if (!option.length) return
    const bodyData = {
      title: option,
      layoutType: selectedEventLayout
    }
    addEventType(bodyData)
  };

  useEffect(() => {
    getEventTypes();
  }, [])

  useEffect(() => {
    if (show) {
      setAllUsers([]);
      setCurrentPageForUserPaging(1);
      dispatch(getUsers({ page: 1, limit: 10 }));
    }
  }, [show, dispatch]);

  useEffect(() => {
    setCurrentPageForUserPaging((prev) => prev + 1);
    if (allUsers?.length > 0 && !isEqual(allUsers, userList)) {
      setAllUsers((previousUsers) => [...previousUsers, ...(userList || [])]);
    } else {
      setAllUsers(userList || []);
    }
  }, [userList]);

  useEffect(() => {
    if (selectedSpeakerUsers.length || selectedListenerUsers.length) {
      setSelectError(false);
    }
  }, [selectedSpeakerUsers, selectedListenerUsers]);

  return (
    <>
      <Modal
        show={show}
        onHide={handleClose}
        contentClassName="rounded-5"
        centered
        scrollable
        fullscreen="sm-down"
      >
        <Modal.Header closeButton>
          <Modal.Title>Create Event</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit(onSubmit)}>
            <InputField control={control} name="title" label="title" placeholder="Enter Title" />
            <div className='my-3'>
              <label htmlFor="">Event Type</label>
              <SelectCustom
                value={selectedEventType}
                options={eventTypes}
                onChange={(eventType) => setSelectedEventType(eventType as IEventTypeAPI)}
                variant='squared'
                customClass='addJobSelectField'
                addable={true}
                saveOption={(eventTypeTitle) => onSaveOption(eventTypeTitle)}
                setIsAddableInpVisible={(e) => setIsInpEventTypeVis(e)}
              />
            </div>
            {
              IsInpEventTypeVis ?
                <div className='my-4'>
                  <p className='f16'>Layout</p>
                  <ul className={`${Styles.layoutImgsList} mt-2 dflexCenter gap-2`}>
                    <li>
                      <img
                        className={`${Styles.layoutImg} ${selectedEventLayout === EventTypesEnums.GROUP ? Styles.ActiveLayoutImg : ''}`}
                        src={GroupEventImg} alt='layout'
                        onClick={() => setSelectedEventLayout(EventTypesEnums.GROUP)}
                      />
                    </li>
                    <li>
                      <img
                        className={`${Styles.layoutImg} ${selectedEventLayout === EventTypesEnums.WEBINAR ? Styles.ActiveLayoutImg : ''}`}
                        src={WebinarEventImg} alt='layout'
                        onClick={() => setSelectedEventLayout(EventTypesEnums.WEBINAR)}
                      />
                    </li>
                    <li>
                      <img
                        className={`${Styles.layoutImg} ${selectedEventLayout === EventTypesEnums.ONEONONE ? Styles.ActiveLayoutImg : ''}`}
                        src={OneOnOneEventImg} alt='layout'
                        onClick={() => setSelectedEventLayout(EventTypesEnums.ONEONONE)} />
                    </li>

                  </ul>
                </div>
                :
                ''
            }
            <TextArea control={control} name="description" label="Description" />
            <div className="mb-3">
              <p>Attach Files</p>
              <FileUploader
                getUploadedFile={(e) => {
                  setSelectedFile(e.target.files[0]);
                }}
              />
              {
                selectedFile?.name ?
                  <div className="my-2">
                    <img fetchPriority="high" decoding="async"loading="lazy" src={URL.createObjectURL(selectedFile)} style={{ width: '100px', height: '100px' }} />
                  </div>
                  : ''
              }
            </div>
            <ControlledRadioGroup
              control={control}
              name="meta.status"
              label="Schedule"
              options={eventStatusOptions}
              varient="borderLess"
            />
            <div>
              {
                scheduleValue === EventStatus.UPCOMING ?
                  <Row>
                    <Col md={6}>
                      <InputField control={control} type="datetime-local" name="meta.startDate" label="Start Date" />
                    </Col>
                    <Col md={6}>
                      <InputField control={control} type="datetime-local" name="meta.endDate" label="End Date" />
                    </Col>
                  </Row>
                  : ''
              }
            </div>

            <ControlledRadioGroup
              control={control}
              name="meta.type"
              label="Privacy"
              options={eventPrivacy}
            />

            {
              privacyValue == EventType.PRIVATE ?
                <div className="mb-3">
                  <p>Invite Speakers</p>
                  <Autocomplete
                    disablePortal
                    id="combo-box-invite-speakers"
                    multiple={true}
                    options={allUsers ?? []}
                    value={selectedSpeakerUsers}
                    onChange={(_event, values) => setSelectedSpeakerUsers(values)}
                    getOptionLabel={(option) =>
                      `${option?.firstName ?? ""} ${option?.lastName ?? ""}`.trim()
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        variant="standard"
                        placeholder="Search Names..."
                      />
                    )}
                    renderOption={(props, option) => (
                      <li {...props} key={option?._id}>
                        {`${option?.firstName ?? ""} ${option?.lastName ?? ""}`.trim()}
                      </li>
                    )}
                    disableListWrap
                    ListboxProps={{
                      onScroll: (event: React.SyntheticEvent) => {
                        const listboxNode = event.currentTarget;
                        if (
                          listboxNode.scrollTop + listboxNode.clientHeight === listboxNode.scrollHeight &&
                          total !== allUsers?.length - 1
                        ) {
                          getMoreUsers();
                        }
                      },
                    }}
                  />
                  <p className="mt-3">Invite Listeners</p>
                  <Autocomplete
                    disablePortal
                    id="combo-box-invite-listeners"
                    multiple={true}
                    options={allUsers ?? []}
                    value={selectedListenerUsers}
                    onChange={(_event, values) => setSelectedListenerUsers(values)}
                    getOptionLabel={(option) =>
                      `${option?.firstName ?? ""} ${option?.lastName ?? ""}`.trim()
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        variant="standard"
                        placeholder="Search Names..."
                      />
                    )}
                    renderOption={(props, option) => (
                      <li {...props} key={option?._id}>
                        {`${option?.firstName ?? ""} ${option?.lastName ?? ""}`.trim()}
                      </li>
                    )}
                    disableListWrap
                    ListboxProps={{
                      onScroll: (event: React.SyntheticEvent) => {
                        const listboxNode = event.currentTarget;
                        if (
                          listboxNode.scrollTop + listboxNode.clientHeight === listboxNode.scrollHeight &&
                          total !== allUsers?.length - 1
                        ) {
                          getMoreUsers();
                        }
                      },
                    }}
                  />
                  <div className={Styles.secondary}>Invitations</div>
                  {
                    selectError && !selectedSpeakerUsers?.length && !selectedListenerUsers?.length ?
                      <p className="c-secondary f14"> Select Users </p>
                      : ''
                  }
                </div>
                : ''
            }
            <div className="mt-5">
              <Button type="submit" label="Create" size="smallBtn" isLoading={status === "pending" ? true : false} />
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default CreateNewEventModal;
