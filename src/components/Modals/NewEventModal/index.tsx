import { lazy, useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import Modal from "react-bootstrap/Modal";
import isEqual from "lodash/isEqual";
import { Autocomplete, TextField } from "@mui/material";
const InputField = lazy(() => import("src/components/common/Form/InputField"));
import ControlledRadioGroup from "src/components/common/Form/ControlledRadioGroup";
import Styles from "./styles.module.scss";
import Button from 'src/components/common/Button'
import { IoEarthOutline } from "react-icons/io5";
import { HiOutlineLockClosed } from "react-icons/hi";
import TextArea from "src/components/common/TextArea";
import { useEventSchedule } from "src/hooks/form/useEventSchedule";
import { IScheduleEvent } from "src/types/scheduleEvent";
import { EventType } from "src/schema/event";
import { useAuth } from "src/hooks/useAuth";
import { FaFile } from "react-icons/fa6";
import { RxCross1 } from "react-icons/rx";
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
import "react-loading-skeleton/dist/skeleton.css";
import Heading from "src/components/common/Heading";
import { convertDateISOToUTCISOString, convertDateTimeToISOString } from "src/utils/date";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import { useDispatch } from "react-redux";
import { getUsers } from "src/store/apps/auth";
import FileUploader from "src/components/common/Form/FileUploader";
import { toast } from "react-toastify";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import { IoMdResize } from "react-icons/io";
import CoursePreviewModal from "../CoursePreviewModal";
import { useLocation } from "react-router-dom";
import { useInboxChat } from "src/hooks/form/useInboxChat";
import SelectCustom from "src/components/common/Form/SelectCustom";
import Tags from "src/components/Tags";
GlobalWorkerOptions.workerSrc = new URL( 'pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url ).toString();

interface INewEventModal{
    show?: boolean;
    setShow: (param: boolean) => void;
    getScheduleOfSelectedDate: (startDate: Date, endDate: Date) => void,
    calendarStartDate: any,
    calendarEndDate: any,
}

const NewEventModal = ({show , setShow, getScheduleOfSelectedDate, calendarStartDate, calendarEndDate}:INewEventModal) => {
  const dispatch = useDispatch<AppDispatch>();
  const userList = useAppSelector((state: RootState) => state.auth.userList);
  const total = useAppSelector((state: RootState) => state.auth.total);
  const {
    scheduleEvent: {  
      control,
      handleSubmit,
      register,
      setValue,
      reset,
      clearErrors,
      formState: { errors }, },
      createScheduleMeetingEvent,
    store: { status },
  } = useEventSchedule(null);

  const { user: currentUser } = useAuth()
  

  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [selectedHosts, setSelectedHosts] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [currentPageForHostPaging, setCurrentPageForHostPaging] = useState(1);
  const [selectedEmail, setSelectedEmail] = useState([])
  const [uploadedAssets, setUploadedAssets] = useState(null);
  const [isRobiUserSelected, setIsRobiUserSelected] = useState(false);
  const [knowledgeBase, setKnowledgeBase] = useState("");
  const [showCouresPreviewModal, setShowCouresPreviewModal] = useState(false);  
  const [allWorkspaces, setAllWorkspaces] = useState([]);
  const [workspaceDocuments, setWorkspaceDocuments] = useState([]);
  const [selectedWorkspaceDocument, setSelectedWorkspaceDocument] = useState(null);
  const [resetSearchTrigger, setResetSearchTrigger] = useState(0);
  const location = useLocation();
  const workspaceId = location?.state?.workspaceId;  
  const { getWorkspaceFolderInfoById } = useInboxChat();
  const dropdownWorkspaces = useAppSelector((state : RootState) => state.Workspace.dropdownWorkspaces);

  const eventPrivacy = [
    {
      label: "Open",
      value: EventType.PUBLIC,
      icon: <IoEarthOutline />,
      note: "Anyone in the organization will see this Event on their calendar and will be able to join."
    },
    {
      label: "Closed",
      value: EventType.PRIVATE,
      icon: <HiOutlineLockClosed />,
      note: "Only Invited People will see this Event on their calendar and will be able to join."

    },
  ];

  const fetchWorkspaces = async () => {
    const myWorkspaces = dropdownWorkspaces;
    if (myWorkspaces?.length && workspaceId) {
      const findCurrentWorkspace = myWorkspaces?.filter(
        (info) => info?._id == workspaceId
      );
      setSelectedWorkspace({
        _id: findCurrentWorkspace[0]?._id,
        value: findCurrentWorkspace[0]?._id,
        label: findCurrentWorkspace[0]?.name,
        name: findCurrentWorkspace[0]?.name,
      });
      setValue("workspaceId", findCurrentWorkspace[0]?._id);
    }
    setAllWorkspaces(myWorkspaces);
  };
  const fetchDocumentsOfWorkspace = async (id) => {
    const workspaceFolders = await getWorkspaceFolderInfoById(id);
    setWorkspaceDocuments(workspaceFolders);
  };

  const handleEmailAddition = (emails: string[]) => {
    setSelectedEmail(emails);
    setValue("externalUserEmails", emails);
    clearErrors("externalUserEmails");
  };

  const handleEmailDelete = (index: number) => {
    const updated = selectedEmail.filter((_, i) => i !== index);
    setSelectedEmail(updated);
    setValue("externalUserEmails", updated);
  };

  const handleHostSelect = (_event: any, values: any[]) => {
    setSelectedHosts(values);
  };

  const handleInvitePeopleSelect = (_event: any, values: any[]) => {
    setSelectedUsers(values);
    setValue("eventInvitedPeoples", values);
    clearErrors("eventInvitedPeoples");
  };

  const getMoreHost = () => {
    dispatch(getUsers({ page: currentPageForHostPaging, limit: 10 }));
  };

  const validateEmail = (email: string) => {
    const value = email?.trim() || "";
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (!isValid) toast.error("Please enter a valid email");
    return isValid;
  };

  const handleFileUpload = async (file: File) => {
      if (file.type !== "application/pdf") {
        toast.error("Please upload a valid PDF file.");
        setUploadedAssets(null);
        return;
      }
      try {
        const reader = new FileReader();
        reader.onload = async (event) => {
          if (!event.target?.result) {
            toast.error("Failed to read file.");
            return;
          }
          const data = new Uint8Array(event.target.result as ArrayBuffer);
          const pdf = await getDocument({ data }).promise;
          let extractedText = "";
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items
              .map((item) => ("str" in item ? item.str : ""))
              .join(" "); 
            extractedText += pageText + "\n";
          }
          setKnowledgeBase(extractedText.trim());
        };
        reader.readAsArrayBuffer(file);
      } catch (error) {
        console.error("Error extracting text from PDF:", error);
        toast.error("Failed to extract text from PDF. Please try again.");
      }
    };

  const onSubmit = async (data: IScheduleEvent) => {
    const scheduleEventInfo = data;
    const isoStringFromTime = convertDateTimeToISOString(scheduleEventInfo?.fromTime);
    const isoStringToTime = convertDateTimeToISOString(scheduleEventInfo?.toTime);
    const invitedUsers = scheduleEventInfo?.eventInvitedPeoples?.map((user: { _id: any; })=> user?._id);
    const externalUserEmails = selectedEmail?.map((e: any) => e?.value || e);
    if (externalUserEmails?.length) { scheduleEventInfo.externalUserEmails = externalUserEmails; }
    invitedUsers.push(currentUser?._id);
    let eventType = scheduleEventInfo?.eventPrivacy;
    if (eventType == EventType.PUBLIC) eventType = 'Public';
    else  eventType = 'Private';
    scheduleEventInfo['fromTime'] = convertDateISOToUTCISOString(isoStringFromTime);
    scheduleEventInfo['toTime'] = convertDateISOToUTCISOString(isoStringToTime);
    scheduleEventInfo['eventInvitedPeoples'] = invitedUsers;
    scheduleEventInfo['businessId'] = currentUser?.businessId;
    scheduleEventInfo['eventPrivacy'] = eventType;
    if (isRobiUserSelected) {
      scheduleEventInfo.interviewType = "ai";
      if (scheduleEventInfo.prompt || knowledgeBase) {
        scheduleEventInfo.prompt = [scheduleEventInfo.prompt, knowledgeBase].filter(Boolean).join("\n");
      } 
      if (!selectedWorkspace?._id) {
        toast.error("Please select a workspace");
        return;
      }
      if (!selectedWorkspaceDocument?._id) {
        toast.error("Please select a folder");
        return;
      }
      scheduleEventInfo.workspaceId = selectedWorkspace._id;
      scheduleEventInfo.workspaceFolderId = selectedWorkspaceDocument._id;
    } else {
      delete scheduleEventInfo.interviewType;
      delete scheduleEventInfo.prompt;
      delete scheduleEventInfo.knowledgeBase;
      delete scheduleEventInfo.workspaceId;
      delete scheduleEventInfo.workspaceFolderId;
    }
    await createScheduleMeetingEvent(scheduleEventInfo, setShow, getScheduleOfSelectedDate, calendarStartDate, calendarEndDate, reset, setSelectedUsers);
  };

  const resetAllFields = () => {
    reset();
    setSelectedUsers([]);
    setSelectedHosts([]);
    setSelectedEmail([]);
    setSelectedWorkspace(null);
    setSelectedWorkspaceDocument(null);
    setUploadedAssets(null);
    setKnowledgeBase("");
    setIsRobiUserSelected(false);
    setShowCouresPreviewModal(false);
    clearErrors();
    setResetSearchTrigger(prev => prev + 1);
  };
  
  const clearFormErrors = () => {
    clearErrors("workspaceId");
    clearErrors("workspaceFolderId");
    setSelectedWorkspace(null);
    setSelectedWorkspaceDocument(null);
  };

  useEffect(()=>{
    if (selectedUsers?.length > 0) {
      clearErrors('eventInvitedPeoples');
    }
    setValue('eventInvitedPeoples',selectedUsers);
  },[selectedUsers])

  useEffect(() => {
    setIsRobiUserSelected(selectedHosts.some(host => host?.email === "robi@stretegic.com"));
  }, [selectedHosts]);

  useEffect(() => {
      if (dropdownWorkspaces?.length) fetchWorkspaces();
      return () => clearFormErrors();
    }, [show]);

  useEffect(() => {
    if (show) {
      setAllUsers([]);
      setCurrentPageForHostPaging(1);
      dispatch(getUsers({ page: 1, limit: 10 }));
    }
  }, [show]);

  useEffect(() => {
    setCurrentPageForHostPaging((prev) => prev + 1);
    if (allUsers?.length > 0 && !isEqual(allUsers, userList)) {
      setAllUsers((previousUsers) => [...previousUsers, ...(userList || [])]);
    } else {
      setAllUsers(userList || []);
    }
  }, [userList]);
  useEffect(() => {
    if (selectedWorkspace !== null && selectedWorkspace?._id) {
      fetchDocumentsOfWorkspace(selectedWorkspace?._id);
    }
  }, [selectedWorkspace]);


  return (
    <>
      <Modal
        show={show}
        onHide={() => {resetAllFields(); setShow(false);}}
        contentClassName="p-4"
        dialogClassName="modal-760px"
        centered
      >
        <Modal.Header className="pb-0" closeButton>
          <Heading label="New Event" variant="heading2" />
        </Modal.Header>
        <Modal.Body className="w-100 py-1">
          <form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md={12}>
                <InputField
                  control={control}
                  name="eventName"
                  label="Event Name"
                  customClass="eventform"
                  placeholder="Enter name"
                  varaint="borderBottom"
                />
                <div className="my-2 eventFormLabel">
                  <ControlledRadioGroup
                    control={control}
                    name="eventPrivacy"
                    label="Select Your Privacy"
                    options={eventPrivacy}
                    varient="showIconAndLabelOnly"
                    iconPosition="inline"
                  />
                </div>
                <div className="my-2">
                  <p className="f22">Hosts</p>
                  <Autocomplete
                    disablePortal
                    id="combo-box-hosts"
                    multiple={true}
                    options={allUsers ?? []}
                    value={selectedHosts}
                    onChange={handleHostSelect}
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
                      <li {...props} key={option?.id ?? option?._id}>
                        {`${option?.firstName ?? ""} ${option?.lastName ?? ""}`.trim()}
                      </li>
                    )}
                    disableListWrap
                    ListboxProps={{
                      onScroll: (event: React.SyntheticEvent) => {
                        const listboxNode = event.currentTarget;
                        if (
                          listboxNode.scrollTop + listboxNode.clientHeight ===
                            listboxNode.scrollHeight &&
                          total !== allUsers?.length - 1
                        ) {
                          getMoreHost();
                        }
                      },
                    }}
                  />
                </div>
                <div className="my-2">
                  <p className="f22">Invite People</p>
                  <Autocomplete
                    disablePortal
                    id="combo-box-invite-people"
                    multiple={true}
                    options={allUsers ?? []}
                    value={selectedUsers}
                    onChange={handleInvitePeopleSelect}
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
                      <li {...props} key={option?.id ?? option?._id}>
                        {`${option?.firstName ?? ""} ${option?.lastName ?? ""}`.trim()}
                      </li>
                    )}
                    disableListWrap
                    ListboxProps={{
                      onScroll: (event: React.SyntheticEvent) => {
                        const listboxNode = event.currentTarget;
                        if (
                          listboxNode.scrollTop + listboxNode.clientHeight ===
                            listboxNode.scrollHeight &&
                          total !== allUsers?.length - 1
                        ) {
                          getMoreHost();
                        }
                      },
                    }}
                  />
                {errors?.eventInvitedPeoples && (
                  <p className="c-red f16">
                    {errors?.eventInvitedPeoples?.message}
                  </p>
                )}
                </div>
                <div className="my-2 customTagStyleForDesignCampaign border-bottom border-dark">
                  <p className="f22">Invite External People</p>
                  <Tags
                    tags={selectedEmail}
                    name="externalUserEmails"
                    placeholder="Add Emails (Press Enter)"
                    customInputClasses="customTagInput"
                    customTagClasses="customTags"
                    beforeAddValidate={validateEmail}
                    handleAddition={handleEmailAddition}
                    handleDelete={handleEmailDelete}
                  />
                </div>
                <p className="mt-2 f22">Event Date and Time</p>
                <div className={`${Styles.eventDate_and_time} dflexCenter`}>
                  <div className={Styles.eventDate}>
                    <InputField
                      control={control}
                      type="datetime-local"
                      min={new Date().toISOString().slice(0, 16)}
                      name="fromTime"
                      customClass="eventform"
                      varaint="borderLess"
                    />
                  </div>
                  <p>To</p>
                  <div className={Styles.eventDate}>
                    <InputField
                      control={control}
                      min={new Date().toISOString().slice(0, 16)}
                      type="datetime-local"
                      name="toTime"
                      customClass="eventform"
                      varaint="borderLess"
                    />
                  </div>
                </div>
                {isRobiUserSelected && (
                  <div>
                    <div className={"formGroupVideo"}>
                      <label htmlFor="video_title" className="f22 mt-1">
                        Prompt
                      </label>
                      <TextArea
                        control={control}
                        labelfontSize="f20"
                        name="prompt"
                        placeholder="Define guidelines for how Robi will interact with users and respond to certain prompts."
                        variant="borderBottom"
                      />
                    </div>
                    <div className={"formGroupVideo"}>
                      <label htmlFor="video_title" className="f22">
                        Knowledge Base
                      </label>
                      <p className="f18 graphik-reg c-gray">
                        Upload documents with information you want Robi to
                        understand and Use in the Meeting.
                      </p>
                    </div>
                    <div className="mb-1">
                      <FileUploader
                        multiple={true}
                        size="size-10"
                        customClass="simpleButton"
                        labelOftheButton="Upload File"
                        acceptExtension={"pdf/*"}
                        getUploadedFile={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            setUploadedAssets(file);
                            handleFileUpload(file);
                          }
                        }}
                      />
                      {uploadedAssets?.name ? (
                        <div className={`d-flex my-1 gap-2 align-items-center`}>
                          <FaFile className="f16 c-primary graphik-reg" />
                          <p className="f16 c-primary graphik-reg">
                            {uploadedAssets.name}
                          </p>
                          <RxCross1
                            onClick={() => {
                              setUploadedAssets(null);
                              setKnowledgeBase(null);
                            }}
                            className="cursor-pointer c-gray f16 graphik-reg"
                          />
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                    <div>
                      <label htmlFor="Workspace" className="f22 mt-1">
                        Select Workspace for Transcript
                      </label>
                      <SelectOne
                        {...register("workspaceId", { required: true })}
                        value={selectedWorkspace}
                        placeholder="Select Workspace"
                        options={allWorkspaces}
                        disabled={workspaceId ? true : false}
                        onChange={(e: any) => {
                          setSelectedWorkspace(e);
                          setValue("workspaceId", e?._id);
                          clearErrors("workspaceId");
                          setSelectedWorkspaceDocument(null);
                          setValue("workspaceFolderId", "");
                        }}
                        variant="bottomOutline"
                        customClasses="rewardsSelector"
                        noOptionMessage="No workspace found"
                      />
                        <label htmlFor="Workspace" className="f22 mt-1">
                        Select Folder
                      </label>
                      <SelectOne
                        {...register("workspaceFolderId", { required: true })}
                        value={selectedWorkspaceDocument}
                        placeholder="Choose a Folder"
                        options={workspaceDocuments}
                        disabled={selectedWorkspace == null ? true : false}
                        onChange={(e: any) => {
                          setSelectedWorkspaceDocument(e);
                          setValue("workspaceFolderId", e?._id);
                          clearErrors("workspaceFolderId");
                        }}
                        customClasses="rewardsSelector bottomOutlineBorder"
                        variant="bottomOutline"
                        noOptionMessage="No workspace folder found"
                      />
                    </div>
                    <div>
                      <label htmlFor="video_title" className="f22 mt-1">
                        Preview
                      </label>
                      <div>
                        <img
                          style={{ maxHeight: "200px", objectFit: "cover",objectPosition:"center" }}
                          className="w-100 h-100"
                          src="https://files2.heygen.ai/avatar/v3/2b901b6b72c4444d81a93a2eb8fe1070_55420/preview_target.webp"
                          alt="avatar image"
                        />
                      </div>
                      <p className="text-center  my-2 f16 c-primary">
                        <span
                          onClick={() => setShowCouresPreviewModal(true)}
                          className="cursor-pointer"
                        >
                          Preview Interactive Avatar <IoMdResize />
                        </span>
                      </p>
                    </div>
                  </div>
                )}
                <div className={Styles.eventScheduleDescription}>
                  <TextArea
                    control={control}
                    name="eventDescription"
                    label="Event Description"
                    variant="borderBottom"
                    labelfontSize="f22"
                    required={true}
                  />
                </div>
                <div className="mt-2 d-flex justify-content-end">
                  <Button label="Cancel" variant="outlined" customClasses="withOutOutline" onClick={()=> {resetAllFields(); setShow(false);}} />
                  <Button
                    type="submit"
                    label="Schedule"
                    variant="primary"
                    isLoading={status === "pending"}
                  />
                </div>
              </Col>
            </Row>
          </form>
        </Modal.Body>
      </Modal>
      <CoursePreviewModal
        show={showCouresPreviewModal}
        setShow={setShowCouresPreviewModal}
        imgSrc="https://files2.heygen.ai/avatar/v3/2b901b6b72c4444d81a93a2eb8fe1070_55420/preview_target.webp"
      />
    </>
  );
};

export default NewEventModal;
