import { useState, useEffect, lazy, useMemo, Suspense, useRef } from "react";
import { Form, Col, } from "react-bootstrap";
import { AppDispatch } from "src/store";
import { Offcanvas } from "react-bootstrap";
import { FiEdit } from "react-icons/fi";
import { IoAdd } from "react-icons/io5";
import { AiOutlineMinus } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { IUser } from "src/types/auth";
import { dateTimeInputFormat, getTodayDateTime, getTodayDateTimeWithOneHour } from "src/utils/date";
import { useGoals } from "src/hooks/form/useGoals";
import { RxCross2 } from "react-icons/rx";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import TaskOffCanvasAssigneeModal from "src/components/Modals/TaskOffCanvasAssigneeModal";
import TaskOffCanvasParticipantsModal from "src/components/Modals/TaskOffCanvasParticipantsModal";
import { SequenceStep } from "src/constants/SequenceSteps";
import { RiArrowDropDownLine, RiDeleteBin6Line } from "react-icons/ri";
import QuillEditorCommentComponent from "src/components/QuillEditorCommentComponent";
import { TbEdit } from "react-icons/tb";
import QuillEditorComponent from "src/components/QuillEditorComponent";
import QuillEditorWithMentions from "src/components/QuillEditorWithMentions";
import { getRemainingBusinessGoalsFetchAction, getRemainingUserBusinessGoalsFetchAction } from "src/store/apps/global";
import moment from "moment";
import TaskOffCanvasWorkspace from "src/components/Modals/TaskOffCanvasWorkspaceModal";
import { EditTaskData } from "src/store/apps/Goals";
import { htmlToCleanText, InitialSystemPrompt } from "src/utils/SequenceObjectsManipulation";
import MentionClickHandler from "src/components/MentionClickHandler";
import DeleteModalComponent from "src/components/DeleteModalComponent";
import CommonModal from "src/components/Modals/CommonModal";
import { createMentionNotificationData } from "src/business/QuillEditorWithMentionUser";
import { sendUserNotificationAction } from "src/store/apps/notification";
import { useAuth } from "src/hooks/useAuth";
import { domainConfig } from "src/hooks/useDomainConfig";
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));;
import Button from 'src/components/common/Button'
const WorkspacePlaceholder = domainConfig.logos.favicon
const PlaceholderUserImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/userPlaceholder.png"

interface Validation {
  value: any;
  message: string;
}

interface Validations {
  title: Validation,
  description: Validation,
  taskdueDate: Validation,
  workspace?: Validation;
  performanceGoal: Validation
  SequenceStep: Validation
}

interface ITaskOffCanvas {
  show: boolean;
  setShow: (param: boolean) => void;
  selectedParticipants: any;
  setSelectedParticipants: any;
  selectedAssignee: any;
  setSelectedAssignee: any;
  selectedWorkspace: any
  setSelectedWorkspace?: any
  CanvasFormData: any
  setCanvasFormData: (param: object) => void
  setGoalDetails: any
  GoalDetails: any
  setDescription: any
  description: any
  comments: any
  setComments: any
  performanceGoalId?: string
  refetch?: any
  sequenceStatus?: string
}

const EditSequenceCanvas = ({ show, setShow, selectedParticipants, setSelectedParticipants, selectedAssignee, setSelectedAssignee, selectedWorkspace, setSelectedWorkspace, setCanvasFormData, CanvasFormData, GoalDetails, setGoalDetails, setDescription, description, comments, setComments, performanceGoalId, refetch, sequenceStatus }: ITaskOffCanvas) => {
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
    createdAt: "",
    text: "",
  });
  const [ShowStepDropdown, setShowStepDropdown] = useState(false)
  const [SelectedComment, setSelectedComment] = useState<any>({});
  const [showCommentEditor, setShowCommentEditor] = useState(false);
  const [DeletedCommentsIdsArray, setDeletedCommentsIdsArray] = useState([])
  const [approveLoader, setApproveLoader] = useState(false);
  const [employeeImages, setEmployeeImages] = useState({});
  useEffect(() => {
    getAllGoalsForDropdown()
    if (!permission["BCSAdmin"]) {
      dispatch(getRemainingUserBusinessGoalsFetchAction(dispatch));
    } else {
      dispatch(getRemainingBusinessGoalsFetchAction(dispatch));
    }
  }, []);

  const validations: Validations = {
    title: { value: CanvasFormData.title, message: "Enter Task Name" },
    description: { value: description, message: "Enter Task Description" },
    taskdueDate: { value: CanvasFormData.taskdueDate, message: "Enter Due Date" }, // Example
    performanceGoal: { value: CanvasFormData.performanceGoal?.title, message: "Select Goal First" }, // Example
    SequenceStep: { value: CanvasFormData.SequenceStep?.value, message: "Select Step First" }, // Example
  };

  const [errors, setError] = useState({
    title: { message: "", },
    description: { message: "", },
    taskdueDate: { message: "", },
    workspace: { message: "", },
    performanceGoal: { message: "", },
    SequenceStep: { message: "", }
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
        createdAt: "",
        text: "",
      });
      setShowCommentEditor(false);
    }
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

  const handleSaveEditedComment = () => {
    if (SelectedComment?.isOld === true) {
      setComments(comments?.map((comment) => comment?._id === SelectedComment?._id ? { ...comment, text: SelectedComment?.text, isUpdated: true } : comment));
    }
    else {
      setComments(comments?.map((comment) => comment?._id === SelectedComment?._id ? { ...comment, text: SelectedComment?.text, } : comment));
    }
    setSelectedComment({});
    setShowCommentEditor(false);
  };

  const handleDeleteComment = (Comment) => {
    if (Comment?.isOld === true) {
      setDeletedCommentsIdsArray([...DeletedCommentsIdsArray, Comment?._id])
    }
    setComments(comments?.filter((comment) => comment._id !== Comment?._id));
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

  const handleRemoveWorkspace = (workspace: any) => {
    setSelectedWorkspace(selectedWorkspace?.filter((ele: any) => ele?._id !== workspace?._id));
  };

  const handleRemoveParticipants = (user: IUser) => {
    setSelectedParticipants(selectedParticipants?.filter((ele: IUser) => ele?._id !== user?._id));
  };

  const handleClose = () => {
    setCanvasFormData({
      performanceGoal: { _id: "", value: "", label: "", title: "", description: "" },
      title: "",
      taskdueDate: getTodayDateTimeWithOneHour(),
      percentage: 0,
      comments: [],
      dueDate: getTodayDateTimeWithOneHour(),
      SequenceStep: { id: null, name: "", value: "" }
    });
    setDescription("")
    setComments([])
    setSelectedAssignee([]);
    setSelectedWorkspace([]);
    setSelectedParticipants([]);
    setShow(false)
    setError({
      title: { message: "", },
      description: { message: "", },
      taskdueDate: { message: "", },
      workspace: { message: "", },
      performanceGoal: { message: "", },
      SequenceStep: { message: "", }
    })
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

  const HandleStepSelect = (step) => {
    setCanvasFormData({ ...CanvasFormData, "SequenceStep": step })
    setError((prevState) => {
      const updatedErrors = { ...prevState };
      delete updatedErrors["SequenceStep"];
      return updatedErrors;
    });
    setShowStepDropdown(false)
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

  const checkImageValid = (url) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = url;
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
    });
  };

  const IsTaskDueDateGreater = () => {
    const taskDate = CanvasFormData?.taskdueDate.slice(0, 10);
    const goalDate = CanvasFormData?.dueDate.slice(0, 10);
    let isDateGreater = false
    if (taskDate > goalDate) {
      isDateGreater = true
    } else {
      isDateGreater = false
    }
    return isDateGreater
  }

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

  const ShowRobiNotification = (SelectedTask) => {
    if (SelectedTask?.robiMeta?.acknowledged === false) {
      if (SelectedTask?.robiMeta?.percentageToUpdate) {
        CanvasFormData.percentage = SelectedTask?.robiMeta?.percentageToUpdate
      }
    }

    if (SelectedTask?.robiMeta?.approved === false && SelectedTask?.robiMeta?.acknowledged === false) {
      return true
    }
    return false
  }

  const HandleRobiApproval = (reject) => {
    const newErrors = { ...errors };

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
    const NewComments = comments?.filter((el) => el?.isNew === true)
    const UpdatedComments = comments?.filter((el) => el?.isUpdated === true)
    const UpdateData = {
      ...(permission['tasksAdmin'] ? {
        participantIds: selectedParticipants?.map((el) => el?._id),
        assigneeId: selectedAssignee?.length ? selectedAssignee[0]._id : null,
        workspaceId: selectedWorkspace?.length ? selectedWorkspace[0]._id : null,
      } : {}),
      title: CanvasFormData.title,
      description: description,
      performanceGoalId: performanceGoalId,
      dueDate: CanvasFormData?.taskdueDate,
      percentage: reject ? 0 : CanvasFormData.percentage,
      robiMeta: {
        ...CanvasFormData.robiMeta,
        approved: reject ? false : true,
        acknowledged: true
      },
      newComments: NewComments?.map((el) => {
        return {
          performanceGoalId: performanceGoalId,
          taskId: CanvasFormData._id,
          text: el?.text
        }
      }),
      commentsToUpdate: UpdatedComments?.map((el) => {
        return {
          commentId: el?._id,
          text: el?.text
        }
      }),
      commentsToDeleteIds: DeletedCommentsIdsArray
    };
  }
  const HandelCanvasSubmit = async () => {
    setError({
      title: { message: "", },
      description: { message: "", },
      taskdueDate: { message: "", },
      workspace: { message: "", },
      performanceGoal: { message: "", },
      SequenceStep: { message: "", }
    })
    const newErrors = { ...errors };
    let checkTaskDate = IsTaskDueDateGreater()

    if (checkTaskDate && !(CanvasFormData?.dueDate > getTodayDateTime())) {
      const errorMessage = !CanvasFormData?.performanceGoal._id ? "Select Valid Date" : "Task should not have due date later than the goal's due date."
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

    const getSequenceStepMeta = () => {
      const step = CanvasFormData?.SequenceStep?.value;
      if (step === "PHONE_CALL") {
        return {
          callType: "Outbound",
          consultantName: "Robi",
          consultantPhoneNumber: user?.business?.phone,
          systemPrompt: InitialSystemPrompt,
          formattedPrompt: htmlToCleanText(InitialSystemPrompt),
          consultantFirstMessage: `Hi! This is Robi from ${domainConfig.brandName}. I'm reaching out to assist you today. Let's get started.`,
          consultantVoicemailMessage: `Hey, this is Robi from ${domainConfig.brandName}. Just giving you a quick call. No rush — feel free to reach out when you're ready, or I'll check back in later. Take care!`
        };
      }
      if (step === "AUTOMATIC_EMAIL") {
        return {
          emailTemplate: `Welcome To ${domainConfig.brandName}`,
          subject: `Welcome To ${domainConfig.brandName}`
        };
      }
      return {};
    };

    if (location.pathname === "/sequence/create-sequence") {
      setGoalDetails((prevState) => ({
        ...prevState,
        tasks: prevState?.tasks?.map((task, index) => {
          if (index === CanvasFormData?.index) {
            const isSameStep = task?.SequenceStep?.value === CanvasFormData?.SequenceStep?.value;
            let updatedSequenceStepMeta = isSameStep ? task.sequenceStepMeta : getSequenceStepMeta();
            return {
              ...task,
              ...CanvasFormData,
              participants: selectedParticipants,
              assignee: selectedAssignee,
              comments: comments,
              description: description,
              workspace: selectedWorkspace,
              sequenceStepMeta: updatedSequenceStepMeta
            };
          } else {
            return task;
          }
        })
      }))
    }
    else {
      const NewComments = comments?.filter((el) => el?.isNew === true)
      const UpdatedComments = comments?.filter((el) => el?.isUpdated === true)
      const UTCDueDate = new Date(CanvasFormData?.taskdueDate);
      const UpdateData = {
        ...(permission['tasksAdmin'] ? {
          participantIds: selectedParticipants?.map((el) => el?._id),
          assigneeId: selectedAssignee?.length ? selectedAssignee[0]._id : null,
          workspaceId: selectedWorkspace?.length ? selectedWorkspace[0]._id : null,
        } : {}),
        title: CanvasFormData.title,
        description: description,
        performanceGoalId: CanvasFormData?.performanceGoal?._id,
        dueDate: UTCDueDate.toISOString(),
        percentage: CanvasFormData.percentage,
        sequenceStep: CanvasFormData?.SequenceStep?.value,
        sequenceStepMeta: getSequenceStepMeta(),
        newComments: NewComments?.map((el) => {
          return {
            performanceGoalId: CanvasFormData?.performanceGoal?._id,
            taskId: CanvasFormData._id,
            text: el?.text
          }
        }),
        commentsToUpdate: UpdatedComments?.map((el) => {
          return {
            commentId: el?._id,
            text: el?.text
          }
        }),
        commentsToDeleteIds: DeletedCommentsIdsArray,
        ...(CanvasFormData?.oldDueDate ? {
          isDueDateChanged: CanvasFormData?.oldDueDate === CanvasFormData?.taskdueDate ? false : true
        } : {}),
      };
      dispatch(EditTaskData({ id: CanvasFormData._id, UpdateData })).then(() => {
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
              CanvasFormData?._id,
            );
            dispatch(sendUserNotificationAction(notificationData));
          }
        }
        refetch()
      });
    }

    setCanvasFormData({
      performanceGoal: { _id: "", value: "", label: "", title: "", description: "" },
      title: "",
      taskdueDate: getTodayDateTimeWithOneHour(),
      percentage: 0,
      comments: [],
      dueDate: getTodayDateTimeWithOneHour(),
      SequenceStep: { id: null, name: "", value: "" },
    });
    setDescription("")
    setShowStepDropdown(false)
    setComments([])
    setSelectedAssignee([]);
    setSelectedWorkspace([]);
    setSelectedParticipants([]);
    setShow(false)
    setError({
      title: { message: "", },
      description: { message: "", },
      taskdueDate: { message: "", },
      workspace: { message: "", },
      performanceGoal: { message: "", },
      SequenceStep: { message: "", }
    })
  };
  return (
    <>
      <div>
        <Offcanvas show={show} placement="end" className={`offcanvas_taskEdit ${Styles.offcanvas_taskEdit}`} onhide={handleClose}>
          <Offcanvas.Header >
            <Offcanvas.Title>
              <Heading label={"Edit a Sequence Step"} variant="heading1" className="f24 graphik-medium" />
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
                    value={CanvasFormData?.performanceGoal?._id ? CanvasFormData?.performanceGoal : null}
                    variant="bottomOutline"
                    onChange={(e) => {
                      setError((prevState) => {
                        const updatedErrors = { ...prevState };
                        delete updatedErrors["performanceGoal"];
                        return updatedErrors;
                      });
                      setCanvasFormData({
                        ...CanvasFormData,
                        "performanceGoal": { _id: e?._id, title: e?.title, value: e?.title, description: e?.description },
                        "dueDate": dateTimeInputFormat(e?.dueDate),
                      })
                    }}
                    customClasses="createTaskPlaceHolder"
                    placeholder="Select"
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
                <div className="position-relative">
                  <Form.Group as={Col} md="12" className="text-left">
                    <div className={Styles.FieldHeading}>Sequence Step</div>
                    <div className="d-flex align-items-center me-3">
                      <input type="text"
                        value={CanvasFormData?.SequenceStep?.name}
                        className={Styles.FieldInput}
                        placeholder="Select Sequence Step"
                        onClick={() => setShowStepDropdown(!ShowStepDropdown)}
                      />
                      <span><RiArrowDropDownLine size={30} /></span>
                    </div>
                    {errors?.SequenceStep?.message ? <div className="justify-content-start text-danger graphik-reg">{errors?.SequenceStep?.message}</div>
                      : null}
                    {ShowStepDropdown ?
                      <div className={Styles.DropdownMainWrapper}>
                        {SequenceStep?.map((el) => {
                          return (
                            <div className={Styles.DropdownMain} onClick={() => HandleStepSelect(el)}>
                              <div className="d-flex gap-3 align-items-center mb-1">
                                <div>
                                  <img fetchPriority="high" decoding="async"src={el?.icon} alt="Icon" />
                                </div>
                                <div className={Styles.StepName}>{el?.name}</div>
                              </div>
                              <div className={Styles.StepDescription}>{el?.description}</div>
                            </div>
                          )
                        })
                        }
                      </div>
                      : null}
                  </Form.Group>
                </div>
                {/* Due date */}
                <div className={Styles.FieldMain}>
                  <div className={`${Styles.FieldHeading} d-flex gap-3 align-items-center`}>
                    <span>Due Date</span>
                    <span className="c-primary cursor-pointer"><FiEdit /></span>
                  </div>
                  <input
                    type="datetime-local"
                    value={CanvasFormData?.taskdueDate}
                    name="taskdueDate"
                    min={getTodayDateTime()}
                    max={CanvasFormData?.dueDate}
                    onChange={handleChange}
                    className={`${Styles.FieldInput}`}
                    style={{ width: "40%" }}
                    placeholder="Select due date"
                  />
                  {errors?.taskdueDate?.message ? <div className="justify-content-start text-danger graphik-reg">{errors?.taskdueDate?.message}</div>
                    : null}
                  {sequenceStatus === "COMPLETED" ? <div className="justify-content-start text-warning graphik-semiBold">Updating Task Due Date Will Activate Your Sequence</div> : null}
                </div>

                {permission['tasksAdmin'] && ShowRobiNotification(CanvasFormData) ?
                  <div className={Styles.RobiNotificationWrapper}>
                    <div className={Styles.RobiMessage}>
                      <span>Robi </span>has completed the task, please review it.
                    </div>
                    <div>
                      <Button
                        label="Reject"
                        size="medium"
                        variant="filled"
                        color="secondary"
                        className="f16  graphik-medium"
                        disable={approveLoader}
                        onClick={() => HandleRobiApproval(true)}
                      />
                      <Button
                        label="Approve"
                        size="medium"
                        variant="filled"
                        color="primary"
                        className="f16  graphik-medium"
                        isLoading={approveLoader}
                        disable={approveLoader}
                        onClick={() => HandleRobiApproval(false)}
                      />
                    </div>
                  </div> : null}
                <>
                  <div className={Styles.FieldMain}>
                    <p className={` ${Styles.FieldHeading} ${Styles.assignees_Heading} d-flex gap-3 align-items-center`}>
                      <span>Assignee</span>
                      {!selectedAssignee?.length && permission['tasksAdmin'] && !ShowRobiNotification(CanvasFormData) ? <span className="c-primary cursor-pointer" onClick={() => {
                        setAssigneeModal(true)
                        setError((prevState) => {
                          const updatedErrors = { ...prevState };
                          delete updatedErrors?.workspace;
                          return updatedErrors;
                        })
                      }}><IoAdd /></span> : null}
                    </p>
                    {selectedAssignee?.length ?
                      <div className={`d-flex align-items-center gap-3`}>
                        {selectedAssignee?.map((assignee) => {
                          return (
                            <div className={`${Styles.AssigneeChip} d-flex gap-3 align-items-center my-2`}>
                              <RenderAvatar name={`${assignee?.firstName} ${assignee?.lastName}`} image={assignee?.profilePicUrl} size="x-small" varaint="round" />
                              <span className="c-primary">{assignee?.firstName + " " + assignee?.lastName}</span>
                              {permission['tasksAdmin'] && !ShowRobiNotification(CanvasFormData) ?
                                <span className={Styles.crossIcon} onClick={() => handleRemoveAssignee(assignee)}><RxCross2 /></span>
                                : null}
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
                      {permission['tasksAdmin'] && !ShowRobiNotification(CanvasFormData) ?
                        <span className="c-primary cursor-pointer" onClick={() => setParticipantsModal(true)}><IoAdd /></span>
                        : null}
                    </p>
                    {selectedParticipants?.length ?
                      <div className={`d-flex align-items-center flex-wrap gap-2`}>
                        {selectedParticipants?.map((participants) => {
                          return (
                            <div className={`${Styles.AssigneeChip} d-flex gap-2 align-items-center my-2`}>
                              <RenderAvatar name={`${participants?.firstName} ${participants?.lastName}`} image={participants?.profilePicUrl} size="x-small" varaint="round" />
                              <span className="c-primary">{participants?.firstName + " " + participants?.lastName}</span>
                              {permission['tasksAdmin'] && !ShowRobiNotification(CanvasFormData) ?
                                <span className={Styles.crossIcon} onClick={() => handleRemoveParticipants(participants)}><RxCross2 /></span>
                                : null}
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
                        {!selectedWorkspace?.length && permission['tasksAdmin'] && !ShowRobiNotification(CanvasFormData) ?
                          <span className="c-primary cursor-pointer" onClick={() => {
                            setWorkspaceModal(true)
                            setError((prevState) => {
                              const updatedErrors = { ...prevState };
                              delete updatedErrors?.workspace;
                              return updatedErrors;
                            })
                          }}><IoAdd /></span>
                          : null}
                      </p>
                      {selectedWorkspace?.length ?
                        <div className={`d-flex align-items-center gap-3`}>
                          {selectedWorkspace?.map((workspace) => {
                            return (
                              <div className={`${Styles.AssigneeChip} d-flex gap-3 align-items-center my-2`}>
                                <RenderAvatar name={workspace?.name} image={workspace?.photoUri?.length ? workspace?.photoUri : WorkspacePlaceholder} size="x-small" varaint="round" />
                                <span className="c-primary">{workspace?.name}</span>
                                {permission['tasksAdmin'] && !ShowRobiNotification(CanvasFormData) ?
                                  <span className={Styles.crossIcon} onClick={() => handleRemoveWorkspace(workspace)}><RxCross2 /></span>
                                  : null}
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

                <div className={Styles.FieldMain}>
                  <div className={`${Styles.FieldHeading} d-flex gap-3 align-items-center`}>
                    <span>{getTaskStatus(CanvasFormData?.percentage)}</span>
                    {!ShowRobiNotification(CanvasFormData) ?
                      <span className={` ${CanvasFormData?.percentage === 0 ? null : "c-primary cursor-pointer"}`} onClick={() => handleUpdateProgress("min")}>
                        <AiOutlineMinus />
                      </span>
                      : null}

                    {!ShowRobiNotification(CanvasFormData) ?
                      <span className={`${CanvasFormData?.percentage === 100 ? null : "c-primary cursor-pointer"}`} onClick={() => handleUpdateProgress("add")}>
                        <IoAdd />
                      </span>
                      : null}
                  </div>
                  <div className={`dflexCenter my-3 ${Styles.ProgressbarMainWrapper}`}>
                    <span>{CanvasFormData?.percentage}%</span>
                    <div className={Styles.ProgressBar}>
                      <div className={Styles.ProgressBarDone} style={
                        Number(CanvasFormData?.percentage) === 25 ? { backgroundColor: "var(--red)", width: "25%" } :
                          Number(CanvasFormData?.percentage) === 50 ? { backgroundColor: "var(--secondary)", width: "50%" } :
                            Number(CanvasFormData?.percentage) === 75 ? { backgroundColor: "var(--dark-primary)", width: "75%" } :
                              Number(CanvasFormData?.percentage) === 100 ? { backgroundColor: "var(--primary)", width: "100%" } :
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
                    taskId={CanvasFormData?._id}
                    mentionedUsers={(users) => {
                      mentionedUsersInDescriptionRef.current = users;
                    }}
                  />
                  {errors?.description?.message ? <div className="justify-content-start text-danger graphik-reg mt-1">{errors?.description?.message}</div>
                    : null}
                </div>

                <div className={`${Styles.FieldHeading} position-relative align-items-center`}>
                  <div className="c-gray">Comments</div>
                  <div className={`${Styles.CommentUserAvatar} mb-2`}>
                    <img fetchPriority="high" decoding="async"src={user?.profilePicUrl || PlaceholderUserImg} alt="User" />
                  </div>
                  {showCommentEditor ? (
                    <QuillEditorWithMentions
                      value={newComment?.text}
                      setValue={(value) => setNewComment({ ...newComment, "text": value })}
                      placeholder="Leave a comment..."
                      customClass="quillEditorSize-rim c-black"
                      taskId={CanvasFormData?._id}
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
                  {showCommentEditor && (
                    <div className="position-absolute" style={{ right: '0' }}>
                      <button className={Styles.commentBtn} onClick={HandleAddNewComment}>Save</button>
                      <button className={Styles.commentBtn} onClick={HandleCancelComment}>Cancel</button>
                    </div>
                  )}
                </div>
                <br />
                <div className="position-relative mb-5">
                  {comments && comments?.map((comment) => {
                    return (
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
                                {user?._id === comment?.user?._id ?
                                  <>
                                    {/* <TbEdit className={Styles.EditIcon} onClick={() => setSelectedComment(comment)} /> */}
                                    <RiDeleteBin6Line
                                      className={Styles.DeleteIcon}
                                      onClick={() => {
                                        setSelectedCommentForDelete(comment);
                                        setShowDeleteModal(true);
                                      }}
                                    />
                                  </>
                                  : null}
                              </div>
                            )}
                          </div>
                          <div className="d-flex gap-2 align-items-center my-1">
                            <div className={Styles.CommentUserAvatar}>
                              <img fetchPriority="high" decoding="async"src={employeeImages[comment?.user?.profilePicUrl] || PlaceholderUserImg} alt="User" />
                            </div>
                            <div>{comment?.user?.fullName}</div>
                            <div className={Styles.comntTime}>{comment?.createdAt}</div>
                          </div>
                        </div>
                        <div >
                          {SelectedComment?._id === comment?._id ? (
                            <QuillEditorWithMentions
                              value={SelectedComment?.text}
                              setValue={(value) => setSelectedComment({ ...SelectedComment, text: value })}
                              placeholder="Edit your comment..."
                              customClass="quillEditorSize-rim"
                              taskId={CanvasFormData?._id}
                            />
                          ) : (
                            <MentionClickHandler
                              comment={comment?.text}
                              isActive={show}
                              dependencies={[CanvasFormData._id, comments, selectedAssignee, selectedWorkspace]}
                              className={Styles.commentBoxScroll}
                            />
                          )
                          }
                        </div>

                      </div>
                    )
                  }
                  )}
                </div>
              </>
            </div>
            <div className={Styles.ActionButtonMainWrapper}>
              <Button
                onClick={HandelCanvasSubmit}
                label="Save Changes"
                color="primary"
                variant="filled"
                customClasses="px-5"
              />
            </div>
          </Offcanvas.Body>
        </Offcanvas>
      </div>
      <Suspense fallback={null}>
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
      </Suspense>
    </>

  );
};

export default EditSequenceCanvas;
