import { useState, useEffect, lazy, useMemo, useRef } from "react";
import { Form, Col, Row } from "react-bootstrap";
import { AppDispatch } from "src/store";
import { Offcanvas } from "react-bootstrap";
import { FiEdit } from "react-icons/fi";
import { IoAdd } from "react-icons/io5";
import { AiOutlineMinus } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { IUser } from "src/types/auth";
import { dateInputFormat, getTodayDate } from "src/utils/date";
import { useAuth } from "src/hooks/useAuth";
import { useGoals } from "src/hooks/form/useGoals";
import { RxCross2 } from "react-icons/rx";
import { getRemainingBusinessGoalsFetchAction, getRemainingUserBusinessGoalsFetchAction } from "src/store/apps/global";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import TaskOffCanvasAssigneeModal from "src/components/Modals/TaskOffCanvasAssigneeModal";
import TaskOffCanvasParticipantsModal from "src/components/Modals/TaskOffCanvasParticipantsModal";
import { CreateTask } from "src/store/apps/Goals";
import { RiDeleteBin6Line } from "react-icons/ri";
import TaskOffCanvasWorkspace from "src/components/Modals/TaskOffCanvasWorkspaceModal";
import QuillEditorWithMentions from "src/components/QuillEditorWithMentions";
import moment from "moment";
import MentionClickHandler from "src/components/MentionClickHandler";
import CommonModal from "src/components/Modals/CommonModal";
import DeleteModalComponent from "src/components/DeleteModalComponent";
import { createMentionNotificationData } from "src/business/QuillEditorWithMentionUser";
import { sendUserNotificationAction } from "src/store/apps/notification";
import StatusDropdown from "../StatusDropdown";
import CommentAttachmentsUploader, { UploadedAttachment } from "../CommentAttachmentsUploader";
import { getFileIcon, isImageFile } from "src/utils/file";
import TaskAttachmentsFilePreviewModal from "src/components/Modals/TaskAttachmentsFilePreviewModal";
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));;
import Button from 'src/components/common/Button'
import { domainConfig } from 'src/hooks/useDomainConfig';
const WorkspacePlaceholder = domainConfig.logos.favicon
const PlaceholderUserImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/userPlaceholder.png"

interface Validation {
  value: any;
  message: string;
}

interface Validations {
  performanceGoal: Validation;
  title: Validation;
  description?: Validation;
  taskdueDate?: Validation;
  workspace?: Validation;
}
interface ITaskCanvasFromProps {
  title: string,
  taskdueDate: string,
  percentage: number,
  comments: string[]
}
interface ITaskOffCanvas {
  show: boolean;
  setShow: (param: boolean) => void;
  selectedParticipants: any;
  setSelectedParticipants: any;
  selectedAssignee: any;
  setSelectedAssignee: any
  selectedWorkspace: any
  setSelectedWorkspace: any;
  CanvasFormData: ITaskCanvasFromProps
  setCanvasFormData: (param: object) => void
  setGoalDetails: any
  GoalDetails: any
  setDescription: any
  description: any
  comments: any
  setComments: any
  performanceGoalId?: string
  refetch?: any
}

const CreateFromTaskCanvas = ({ show, setShow, selectedParticipants, setSelectedParticipants, selectedAssignee, setSelectedAssignee, selectedWorkspace, setSelectedWorkspace, setCanvasFormData, CanvasFormData, GoalDetails, setGoalDetails, setDescription, description, comments, setComments, performanceGoalId, refetch }: ITaskOffCanvas) => {
  const dispatch = useDispatch<AppDispatch>();
  const { getAllGoalsForDropdown, store: { goalAllDropdown } } = useGoals(null)
  const { permission, user, } = useAuth();
  const [assigneeModal, setAssigneeModal] = useState(false)
  const [workspaceModal, setWorkspaceModal] = useState(false)
  const [participantsModal, setParticipantsModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const mentionedUsersInDescriptionRef = useRef([]);
  const mentionedUsersInCommentsRef = useRef([]);
  const [selectedCommentForDelete, setSelectedCommentForDelete] = useState<any | null>(null);
  const [newComment, setNewComment] = useState({
    _id: "",
    user: {
      _id: user?._id,
      fullName: `${user?.firstName}  ${user?.lastName}`,
      profilePicUrl: user?.profilePicUrl,
    },
    createdAt: new Date().toLocaleTimeString(),
    text: "",
  });
  const [SelectedComment, setSelectedComment] = useState<any>({});
  const [showCommentEditor, setShowCommentEditor] = useState(false);
  const [employeeImages, setEmployeeImages] = useState({});
  const [selectedQAStatus, setSelectedQAStatus] = useState<string | null>(null);
  const [priority, setPriority] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showFilePreview, setShowFilePreview] = useState(false);
  // NEW: keep files as a draft until user clicks Save
  const [draftAttachments, setDraftAttachments] = useState<UploadedAttachment[]>([]);
  const [previewFileName, setPreviewFileName] = useState<string>("");
  const [previewFileExtension, setPreviewFileExtension] = useState<string>("");

  const handleFilePreview = (attachment: any, e?: React.MouseEvent) => {
    // Check if Ctrl (Windows/Linux) or Cmd (Mac) key is pressed
    if (e && (e.ctrlKey || e.metaKey)) {
      window.open(attachment.url, '_blank');
      return;
    }
    
    setPreviewUrl(attachment.url);
    setPreviewFileName(attachment.name);
    setPreviewFileExtension(attachment.fileExtension);
    setShowFilePreview(true);
  };

  const validations: Validations = {
    performanceGoal: { value: GoalDetails.performanceGoalId, message: "Select Goal" },
    title: { value: CanvasFormData.title, message: "Enter Task Name" },
    description: { value: description, message: "Enter Task Description" },
  };

  const [errors, setError] = useState<any>({
    performanceGoal: { message: "", },
    title: { message: "", },
    description: { message: "", },
    taskdueDate: { message: "", },
    workspace: { message: "", },
  });

  const HandleCommentChange = (e: any) => {
    setNewComment({ ...newComment, "text": e.target.value });
  };

  const HandleAddNewComment = () => {
    if (newComment?.text?.trim()) {
      setComments([...comments, { ...newComment, _id: comments?.length + 1, "isNew": true, createdAt: moment().format("MM-DD-YYYY hh:mm a") }]);
      setNewComment({
        _id: "",
        user: {
          _id: user?._id,
          fullName: `${user?.firstName}  ${user?.lastName}`,
          profilePicUrl: user?.profilePicUrl,
        },
        createdAt: new Date().toLocaleTimeString(),
        text: "",
      });
      setShowCommentEditor(false);
    }
  };
  // NEW: accumulate files in the draft
  const handleAddDraftFile = (file: UploadedAttachment) => {
    setDraftAttachments((prev) => [...prev, file]);
    // also reveal the editor buttons if hidden
    setShowCommentEditor(true);
  };

  const HandleCancelComment = () => {
    setShowCommentEditor(false)
    setNewComment({
      _id: "",
      user: {
        _id: user?._id,
        fullName: `${user?.firstName}  ${user?.lastName}`,
        profilePicUrl: user?.profilePicUrl,
      },
      createdAt: new Date().toLocaleTimeString(),
      text: "",
    });
  }

  const handleSaveEditedComment = (Comment) => {
    const updatedComments = comments?.map((comment) => comment?._id === SelectedComment?._id ? { ...comment, text: SelectedComment?.text } : comment);
    setComments(updatedComments);
    setSelectedComment({});
    setShowCommentEditor(false);
  };

  const handleDeleteComment = (_id) => {
    setComments(comments?.filter((comment) => comment._id !== _id));
    setShowDeleteModal(false);
    setSelectedCommentForDelete(null);
  };

  const handleRemoveAssignee = (user: IUser) => {
    setSelectedAssignee(selectedAssignee?.filter((ele: IUser) => ele?._id !== user?._id));
    setSelectedWorkspace([])
    setError((prevState) => {
      const updatedErrors = { ...prevState };
      delete updatedErrors?.workspace;
      return updatedErrors;
    })
  };

  const handleRemoveParticipants = (user: IUser) => {
    setSelectedParticipants(selectedParticipants?.filter((ele: IUser) => ele?._id !== user?._id));
  };

  const handleRemoveWorkspace = (workspace: any) => {
    setSelectedWorkspace(selectedWorkspace?.filter((ele: any) => ele?._id !== workspace?._id));
  };

  const handleClose = () => {
    setCanvasFormData({
      title: "",
      taskdueDate: GoalDetails?.dueDate,
      percentage: 0,
      comments: []
    });
    setGoalDetails({
      performanceGoalId: "",
      businessGoal: { _id: "", value: "", label: "", title: "", description: "" },
      dueDate: getTodayDate(),
      steps: [""],
      departments: [],
      tasks: []
    })
    setDescription("")
    setComments([])
    setSelectedAssignee([]);
    setSelectedWorkspace([]);
    setSelectedParticipants([]);
    setShow(false)
  };

  const getTaskStatus = (percentage) => {
    if (percentage === 0) {
      return "Not started";
    } else if (percentage > 0 && percentage <= 25) {
      return "Started";
    } else if (percentage > 25 && percentage <= 50) {
      return "In Progress";
    } else if (percentage > 50 && percentage <= 75) {
      return "Almost Done";
    } else if (percentage === 100) {
      return "Completed";
    }
  }

  const handleChange = (e) => {
    setCanvasFormData({ ...CanvasFormData, [e?.target?.name]: e?.target?.value });
    if (errors[e?.target?.name]) {
      setError((prevState) => {
        const updatedErrors = { ...prevState };
        delete updatedErrors[e?.target?.name];
        return updatedErrors;
      });
    }
  };

  const handleDescriptionChange = (value) => {
    setDescription(value);
    if (errors.description) {
      setError((prevState) => {
        const updatedErrors = { ...prevState };
        delete updatedErrors?.description;
        return updatedErrors;
      });
    }
  };

  const handleUpdateProgress = (action) => {
    setCanvasFormData((prevState: { percentage: number; }) => {
      return {
        ...prevState, percentage: action === "add" ? prevState?.percentage < 100 ? prevState?.percentage + 25 : 100 : prevState?.percentage > 0 ? prevState?.percentage - 25 : 0,
      };
    });
  };

  const HandelCanvasSubmit = async () => {
    const newErrors = { ...errors };

    let checkTaskDate = IsTaskDueDateGreater()

    if (checkTaskDate && !(GoalDetails?.dueDate < getTodayDate())) {
      const errorMessage = !GoalDetails?.performanceGoalId ? "Select and Valid Date" : "Task should not have due date later than the goal's due date."
      validations.taskdueDate = { value: false, message: errorMessage };
    }

    if (selectedAssignee[0]?.email === "robi@stretegic.com" && !selectedWorkspace[0]?._id) {
      const errorMessage = "Select Workspace"
      validations.workspace = { value: false, message: errorMessage };
    }

    Object?.keys(validations)?.forEach((field) => {
      if (!validations[field]?.value || !validations[field]?.value?.length || validations[field]?.value === "<p><br></p>") {
        newErrors[field] = { message: validations[field]?.message };
      } else {
        newErrors[field] = { message: "" };
      }
    });
    if (Object?.keys(newErrors)?.some(key => newErrors[key].message)) return setError(newErrors);

    const UpdateData = {
      title: CanvasFormData.title,
      description: description,
      performanceGoalId: performanceGoalId,
      participantIds: selectedParticipants?.map((el) => el?._id),
      assigneeId: selectedAssignee?.length ? selectedAssignee[0]._id : null,
      workspaceId: selectedWorkspace?.length ? selectedWorkspace[0]._id : null,
      dueDate: CanvasFormData?.taskdueDate,
      percentage: CanvasFormData.percentage,
      qaStatus: selectedQAStatus,
      priority: priority,
      comments: comments?.map((ele) => {
      const commentObj: any = {
          text: ele?.text
        };
        
        // Only add attachments if there are actual attachments
        if (Array.isArray(ele?.attachments) && ele.attachments.length > 0) {
          commentObj.attachments = ele.attachments.map(att => ({
            name: att.name,
            type: att.mimeType ? `.${att.mimeType.split('/')[1]}` : att.type || '',
            url: att.url
          }));
        }
        
        return commentObj;
      }),
    };
    dispatch(CreateTask(UpdateData)).then((action: any) => {
      const createdTask = action?.payload?.data;
      if (!createdTask?._id) {
        console.error("Task ID not found in response");
        return;
      }
      const taskId = createdTask._id;
      const mentionedInDesc = mentionedUsersInDescriptionRef.current;
      const mentionedInComments = mentionedUsersInCommentsRef.current;
      if (mentionedInDesc.length > 0 || mentionedInComments.length > 0) {
        const uniqueMentionedUserIds = Array.from(
          new Set([
            ...mentionedInDesc.map(user => user.userId),
            ...mentionedInComments.map(user => user.userId),
          ])
        );

        if (uniqueMentionedUserIds.length > 0) {
          const notificationData = createMentionNotificationData(
            uniqueMentionedUserIds,
            `${user?.firstName} ${user?.lastName}`,
            taskId
          );
          dispatch(sendUserNotificationAction(notificationData));
        }
      }
      refetch();
      handleClose();
    });
    setCanvasFormData({
      title: "",
      taskdueDate: getTodayDate(),
      percentage: 0,
      comments: []
    });
    setDescription("")
    setComments([])
    setSelectedAssignee([]);
    setSelectedWorkspace([]);
    setSelectedParticipants([]);
    setSelectedQAStatus(null);
    setPriority(null);
    setShow(false)
  };

  const IsTaskDueDateGreater = () => {
    let isDateGreater = false
    if (CanvasFormData?.taskdueDate > GoalDetails?.dueDate) {
      isDateGreater = true
    } else {
      isDateGreater = false
    }
    return isDateGreater
  }

  useEffect(() => {
    getAllGoalsForDropdown()
    if (!permission["BCSAdmin"]) {
      dispatch(getRemainingUserBusinessGoalsFetchAction(dispatch));
    } else {
      dispatch(getRemainingBusinessGoalsFetchAction(dispatch));
    }
  }, []);

  const checkImageValid = (url) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = url;
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
    });
  };

  useMemo(() => {
    comments?.forEach(user => {
      checkImageValid(user.user?.profilePicUrl).then(isValid => {
        setEmployeeImages(prevState => ({
          ...prevState,
          [user.user?.profilePicUrl]: isValid ? user.user?.profilePicUrl : PlaceholderUserImg
        }));
      });
    });
  }, [comments]);
  return (
    <>
      <div>
        <Offcanvas show={show} placement="end" className={`offcanvas_taskEdit ${Styles.offcanvas_taskEdit}`} onHide={handleClose} >
          <Offcanvas.Header >
            <Offcanvas.Title>
              <Heading label={"Create Task"} variant="heading1" className="f24 graphik-medium" />
            </Offcanvas.Title>
            <div onClick={handleClose} className="cursor-pointer">X</div>

          </Offcanvas.Header>
          <Offcanvas.Body>
            <div className={Styles.CanvasBodyMainWrapper}>
              <div>
                <Form.Group as={Col} md="12" className="text-left">
                  <div className={Styles.FieldHeading}>Goal</div>
                  <SelectOne
                    options={goalAllDropdown || []}
                    variant="bottomOutline"
                    onChange={(e) => {
                      setError((prevState) => {
                        const updatedErrors = { ...prevState };
                        delete updatedErrors["performanceGoal"];
                        return updatedErrors;
                      });
                      setGoalDetails({
                        ...GoalDetails,
                        "businessGoal": { _id: e?.businessGoalId, title: e?.title, value: e?.title, description: e?.description },
                        "dueDate": dateInputFormat(e?.dueDate),
                        "performanceGoalId": e?._id
                      })
                    }}
                    customClasses="createTaskPlaceHolder fw-16"
                  />
                  {errors?.performanceGoal?.message ? <div className="justify-content-start text-danger graphik-reg">{errors?.performanceGoal?.message}</div>
                    : null}
                </Form.Group>
              </div>
              <>
                <div className={`${Styles.FieldMain}`}>
                  <div className={`${Styles.FieldHeading} d-flex gap-3 align-items-center`}>
                    <span>Task Name</span>
                    <span className="c-primary cursor-pointer"><FiEdit /></span>
                  </div>
                  <textarea
                    value={CanvasFormData?.title}
                    name="title"
                    onChange={handleChange}
                    className={Styles.TaskNameInput}
                    placeholder="Input task title"
                  />
                  {errors?.title?.message ? <div className="justify-content-start text-danger graphik-reg">{errors?.title?.message}</div>
                    : null}
                </div>
                {/* Due date */}
                <div className={Styles.FieldMain}>
                  <div className={`${Styles.FieldHeading} d-flex gap-3 align-items-center`}>
                    <span>Due Date</span>
                    <span className="c-primary cursor-pointer"><FiEdit /></span>
                  </div>
                  <input
                    type="date"
                    value={dateInputFormat(CanvasFormData?.taskdueDate)}
                    name="taskdueDate"
                    min={getTodayDate()}
                    max={GoalDetails?.dueDate}
                    onChange={handleChange}
                    className={`${Styles.FieldInput} w-25`}
                    placeholder="Select due date"
                  />
                  {errors?.taskdueDate?.message ? <div className="justify-content-start text-danger graphik-reg">{errors?.taskdueDate?.message}</div>
                    : null}
                </div>

                {permission['tasksAdmin'] ?
                  <>
                    <div className={Styles.FieldMain}>
                      <p className={` ${Styles.FieldHeading} ${Styles.assignees_Heading} d-flex gap-3 align-items-center`}>
                        <span>Assignee</span>
                        {!selectedAssignee?.length ? <span className="c-primary cursor-pointer" onClick={() => {
                          setAssigneeModal(true)
                          setSelectedWorkspace([]);
                        }}><IoAdd /></span> : null}
                      </p>
                      {selectedAssignee?.length ?
                        <div className={`d-flex align-items-center gap-3`}>
                          {selectedAssignee?.map((assignee) => {
                            return (
                              <div className={`${Styles.AssigneeChip} d-flex gap-3 align-items-center my-2`}>
                                <RenderAvatar name={`${assignee?.firstName} ${assignee?.lastName}`} image={assignee?.profilePicUrl} size="x-small" varaint="round" />
                                <span className="c-primary">{assignee?.firstName + " " + assignee?.lastName}</span>
                                <span className={Styles.crossIcon} onClick={() => handleRemoveAssignee(assignee)}><RxCross2 /></span>
                              </div>
                            );
                          })}
                        </div>
                        :
                        <h5 className={Styles.NoAssignee}>No Assignee</h5>
                      }
                    </div>

                    {/*  participants */}
                    <div className={Styles.FieldMain}>
                      <p className={`${Styles.FieldHeading} ${Styles.assignees_Heading} d-flex gap-3 align-items-center`}>
                        <span>Participants</span>
                        <span className="c-primary cursor-pointer" onClick={() => setParticipantsModal(true)}><IoAdd /></span>
                      </p>
                      {selectedParticipants?.length ?
                        <div className={`d-flex align-items-center flex-wrap gap-2`}>
                          {selectedParticipants?.map((participants) => {
                            return (
                              <div className={`${Styles.AssigneeChip} d-flex gap-2 align-items-center my-2`}>
                                <RenderAvatar name={`${participants?.firstName} ${participants?.lastName}`} image={participants?.profilePicUrl} size="x-small" varaint="round" />
                                <span className="c-primary">{participants?.firstName + " " + participants?.lastName}</span>
                                <span className={Styles.crossIcon} onClick={() => handleRemoveParticipants(participants)}><RxCross2 /></span>
                              </div>
                            );
                          })}
                        </div>
                        :
                        <h5 className={Styles.NoParticipants}>No Participants</h5>
                      }
                    </div>
                    {/* Workspace */}
                    {selectedAssignee && selectedAssignee[0]?.email === "robi@stretegic.com" ?
                      <div className={Styles.FieldMain}>
                        <p className={` ${Styles.FieldHeading} ${Styles.assignees_Heading} d-flex gap-3 align-items-center`}>
                          <span>Workspace</span>
                          {!selectedWorkspace?.length ? <span className="c-primary cursor-pointer" onClick={() => {
                            setWorkspaceModal(true)
                            setError((prevState) => {
                              const updatedErrors = { ...prevState };
                              delete updatedErrors?.workspace;
                              return updatedErrors;
                            })
                          }}><IoAdd /></span> : null}
                        </p>
                        {selectedWorkspace?.length ?
                          <div className={`d-flex align-items-center gap-3`}>
                            {selectedWorkspace?.map((workspace) => {
                              return (
                                <div className={`${Styles.AssigneeChip} d-flex gap-3 align-items-center my-2`}>
                                  <RenderAvatar name={workspace?.name} image={workspace?.photoUri?.length ? workspace?.photoUri : WorkspacePlaceholder} size="x-small" varaint="round" />
                                  <span className="c-primary">{workspace?.name}</span>
                                  <span className={Styles.crossIcon} onClick={() => handleRemoveWorkspace(workspace)}><RxCross2 /></span>
                                </div>
                              );
                            })}
                          </div>
                          :
                          <h5 className={Styles.NoAssignee}>No Workspace</h5>
                        }
                        {errors?.workspace?.message ? <div className="justify-content-start text-danger graphik-reg">{errors?.workspace?.message}</div>
                          : null}
                      </div> : null}
                  </>
                  : null}

                <div className={Styles.FieldMain}>
                  <div className={`${Styles.FieldHeading} d-flex gap-3 align-items-center`}>
                    <span>{getTaskStatus(CanvasFormData?.percentage)}</span>
                    <span className={` ${CanvasFormData?.percentage === 0 ? null : "c-primary cursor-pointer"}`} onClick={() => handleUpdateProgress("min")}>
                      <AiOutlineMinus />
                    </span>
                    <span className={`${CanvasFormData?.percentage === 100 ? null : "c-primary cursor-pointer"}`} onClick={() => handleUpdateProgress("add")}>
                      <IoAdd />
                    </span>
                  </div>
                  <div className={`dflexCenter my-3 ${Styles.ProgressbarMainWrapper}`}>
                    <span>{CanvasFormData?.percentage}%</span>
                    <div className={Styles.ProgressBar}>
                      <div className={Styles.ProgressBarDone} style={
                        Number(CanvasFormData?.percentage) === 25 ? { backgroundColor: "var(--red)",width: "25%" } :
                          Number(CanvasFormData?.percentage) === 50 ? { backgroundColor: "var(--secondary)",width: "50%" } :
                            Number(CanvasFormData?.percentage) === 75 ? { backgroundColor:"var(--dark-primary)",width: "75%"  } :
                              Number(CanvasFormData?.percentage) === 100 ? {  backgroundColor:"var(--primary)",width: "100%"  } :
                                { backgroundColor: "#DBDBDB", width: "0%" }
                      }></div>
                    </div>
                  </div>
                </div>

                <div className={Styles.FieldMain}>
                  <div className={`${Styles.FieldHeading} d-flex align-items-center`}>
                    <span className="c-gray">Description</span>
                  </div>

                  <QuillEditorWithMentions
                    value={description}
                    setValue={(value) => handleDescriptionChange(value)}
                    placeholder="Input Description"
                    customClass="quillEditorSize-rim"
                    mentionedUsers={(users) => {
                      mentionedUsersInDescriptionRef.current = users;
                    }}
                  />
                  {errors?.description?.message ? <div className="justify-content-start text-danger graphik-reg mt-1">{errors?.description?.message}</div>
                    : null}
                </div>

                <Row>
                  {permission['qaMode'] && (
                    <Col xs={12} sm={6} md={6} lg={4}>
                      <div className={Styles.FieldMain}>
                        <div className={`${Styles.FieldHeading} d-flex align-items-center`}>
                          <span className="c-gray">Status</span>
                        </div>
                        <StatusDropdown
                          value={selectedQAStatus}
                          onChange={setSelectedQAStatus}
                          placeholder="Select Status"
                          width="100%"
                        />
                      </div>
                    </Col>
                  )}
                  {permission['qaMode'] && (
                    <Col xs={12} sm={6} md={6} lg={4}>
                      <div className={Styles.FieldMain}>
                        <div className={`${Styles.FieldHeading} d-flex align-items-center`}>
                          <span className="c-gray">Priority</span>
                        </div>
                        <StatusDropdown 
                          value={priority} 
                          onChange={setPriority} 
                          isPriority={true}
                          placeholder="Select Priority"
                          width="100%"
                        />
                      </div>
                    </Col>
                  )}
                </Row>

                <div className={`${Styles.FieldHeading} position-relative align-items-center`}>
                  <p className="c-gray">Comments</p>
                  <div className={`${Styles.CommentUserAvatar} mb-2`}>
                    <img fetchPriority="high" decoding="async"src={user?.profilePicUrl || PlaceholderUserImg} alt="User" />
                  </div>
                  {showCommentEditor ? (
                    <QuillEditorWithMentions
                      value={newComment?.text}
                      setValue={(value) => setNewComment({ ...newComment, "text": value })}
                      placeholder="Leave a comment..."
                      customClass="quillEditorSize-rim c-black"
                      mentionedUsers={(users) => {
                        mentionedUsersInCommentsRef.current = users;
                      }}
                    />
                  ) : (
                    <textarea
                      className={`${Styles.CommentBoxTextArea} p-3 f14 mb-2 w-100`}
                      value={newComment?.text}
                      onChange={HandleCommentChange}
                      placeholder="Leave a comment..."
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowCommentEditor(true);
                      }}
                    ></textarea>
                  )}
                </div>
                <br />
                {/* Upload dashed box */}
                <div className="mb-2">
                  <CommentAttachmentsUploader
                    onAttachmentReady={handleAddDraftFile}
                  />
                  {/* Draft files preview (before Save) */}
                  {draftAttachments.length > 0 && (
                    <div className={Styles.DraftAttachmentsGrid}>
                      {draftAttachments.map((att, idx) => {
                        const isImage = isImageFile(att);
                        return (
                          <div className={Styles.DraftAttachmentItem} key={att.url + idx}>
                            <button
                              type="button"
                              className={Styles.RemoveDraftFile}
                              onClick={() =>
                                setDraftAttachments((prev) => prev.filter((_, i) => i !== idx))
                              }
                              aria-label="Remove file"
                            >
                              ×
                            </button>

                            {isImage ? (
                              <img
                                fetchPriority="high"
                                decoding="async"
                                src={att.thumbnailUrl || att.url}
                                alt={att.name}
                                className={Styles.DraftAttachmentThumb}
                                onClick={(e) => handleFilePreview(att, e)}
                              />
                            ) : (
                              <div className={Styles.DraftAttachmentFileIcon}>
                                {getFileIcon(att)}
                              </div>
                            )}

                            <div className={Styles.DraftAttachmentName} title={att.name}>
                              {att.name}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                </div>
                {(showCommentEditor || draftAttachments.length > 0 || (newComment?.text || "").trim().length > 0) && (
                  <div className={Styles.CommentActionsRow}>
                    <div className={Styles.CommentActionsSpacer} />
                    <div className={Styles.CommentActionsButtons}>
                      <button
                        className={Styles.commentBtn}
                        onClick={() => {
                          if (!draftAttachments.length && !(newComment?.text || "").trim()) return;
                          const fileComment = {
                            _id: comments?.length + 1,
                            user: {
                              _id: user?._id,
                              fullName: `${user?.firstName}  ${user?.lastName}`,
                              profilePicUrl: user?.profilePicUrl,
                            },
                            createdAt: moment().format("MM-DD-YYYY hh:mm a"),
                            text: (newComment?.text || "").trim(),
                            attachments: draftAttachments,
                            isNew: true,
                          };
                          setComments([...comments, fileComment]);
                          setDraftAttachments([]);
                          setNewComment({
                            _id: "",
                            user: {
                              _id: user?._id,
                              fullName: `${user?.firstName}  ${user?.lastName}`,
                              profilePicUrl: user?.profilePicUrl,
                            },
                            createdAt: new Date().toLocaleTimeString(),
                            text: "",
                          });
                          setShowCommentEditor(false);
                        }}
                      >
                        Save
                      </button>

                      <button
                        className={Styles.commentBtn}
                        onClick={() => {
                          setDraftAttachments([]);
                          setShowCommentEditor(false);
                          setNewComment({
                            _id: "",
                            user: {
                              _id: user?._id,
                              fullName: `${user?.firstName}  ${user?.lastName}`,
                              profilePicUrl: user?.profilePicUrl,
                            },
                            createdAt: new Date().toLocaleTimeString(),
                            text: "",
                          });
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                <div className="position-relative mb-5">
                  {comments && comments.map((comment) => (
                    <div key={comment?._id} className={`${Styles.FieldHeading} my-3 align-items-center`}>
                      <div className={`${Styles.CmntHead} d-flex align-items-center`}>
                        <div className="position-absolute" style={{ right: '0' }}>
                          {SelectedComment?._id === comment?._id ? (
                            <div>
                              <button className={Styles.saveCancelBtn} onClick={handleSaveEditedComment}>Save</button>
                              <button className={Styles.saveCancelBtn} onClick={() => setSelectedComment({})}>Cancel</button>
                            </div>
                          ) : (
                            <div>
                              <RiDeleteBin6Line
                                className={Styles.DeleteIcon}
                                onClick={() => {
                                  setSelectedCommentForDelete(comment?._id);
                                  setShowDeleteModal(true);
                                }}
                              />
                            </div>
                          )}
                        </div>

                        <div className="d-flex gap-2 align-items-center my-1">
                          <div className={Styles.CommentUserAvatar}>
                            <img fetchPriority="high" decoding="async" src={employeeImages[comment?.user?.profilePicUrl] || PlaceholderUserImg} alt="User" />
                          </div>
                          <div>{comment?.user?.fullName}</div>
                          <div className={Styles.comntTime}>{comment?.createdAt}</div>
                        </div>
                      </div>

                      <div>
                        {SelectedComment?._id === comment?._id ? (
                          <QuillEditorWithMentions
                            value={SelectedComment?.text}
                            setValue={(value) => setSelectedComment({ ...SelectedComment, text: value })}
                            placeholder="Edit your comment..."
                            customClass="quillEditorSize-rim"
                          />
                        ) : (
                          <MentionClickHandler
                            comment={comment?.text}
                            isActive={show}
                            dependencies={[comments, selectedAssignee, selectedWorkspace]}
                            className={Styles.commentBoxScroll}
                          />
                        )}
                      </div>

                      {/* Attachments for THIS comment */}
                      {Array.isArray(comment?.attachments) && comment.attachments.length > 0 && (
                        <div className={Styles.AttachmentBubble}>
                          {comment.attachments.map((att, idx) => {
                            const isImage = isImageFile(att);
                            return (
                              <div 
                                className={Styles.AttachmentItem} 
                                key={att.url + idx}
                                style={{ cursor: 'pointer' }}
                                onClick={(e) => handleFilePreview(att, e)}
                              >
                                {isImage ? (
                                  <img
                                    fetchPriority="high"
                                    decoding="async"
                                    src={att.thumbnailUrl || att.url}
                                    alt={att.name}
                                    className={Styles.AttachmentThumb}
                                  />
                                ) : (
                                  <div className={Styles.AttachmentIcon}>
                                    {getFileIcon(att)}
                                  </div>
                                )}
                                <span className={Styles.AttachmentName}>
                                  {att.name}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

              </>
            </div>
            <div className={Styles.ActionButtonMainWrapper}>

              <Button
                onClick={HandelCanvasSubmit}
                label="Add to Goal"
                color="primary"
                variant="filled"
                customClasses="px-5"
              />
            </div>
          </Offcanvas.Body>
        </Offcanvas>
      </div >
      <TaskOffCanvasAssigneeModal
        show={assigneeModal}
        onHide={() => setAssigneeModal(false)}
        selectedAssignee={selectedAssignee}
        setSelectedAssignee={(e) => setSelectedAssignee(e)}
        unNecessaryUsers={selectedParticipants}
      />
      <TaskOffCanvasParticipantsModal
        show={participantsModal}
        onHide={() => setParticipantsModal(false)}
        selectedParticipants={selectedParticipants}
        setSelectedParticipants={(e) => setSelectedParticipants(e)}
        unNecessaryUsers={selectedAssignee}
      />
      <TaskOffCanvasWorkspace
        show={workspaceModal}
        onHide={() => setWorkspaceModal(false)}
        selectedWorkspace={selectedWorkspace}
        setSelectedWorkspace={(e) => setSelectedWorkspace(e)}
      />
      <CommonModal
        show={showDeleteModal}
        setShow={setShowDeleteModal}
        Component={
          <DeleteModalComponent
            setShow={setShowDeleteModal}
            onSubmit={() => selectedCommentForDelete && handleDeleteComment(selectedCommentForDelete)}
            confirmationTitle="comment"
            title={selectedCommentForDelete?.text}
            isHTMLText={true}
          />
        }
      />
      <TaskAttachmentsFilePreviewModal
        show={showFilePreview}
        onClose={() => {
          setShowFilePreview(false);
          setPreviewUrl(null);
          setPreviewFileName("");
          setPreviewFileExtension("");
        }}
        fileUrl={previewUrl}
        fileName={previewFileName}
        fileExtension={previewFileExtension}
      />
    </>

  );
};

export default CreateFromTaskCanvas;