import { useState, useEffect, lazy, useMemo, Suspense, useRef } from "react";
import { Form, Col } from "react-bootstrap";
import { AppDispatch} from "src/store";
import { Offcanvas } from "react-bootstrap";
import { FiEdit } from "react-icons/fi";
import { IoAdd } from "react-icons/io5";
import { AiOutlineMinus } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { IUser } from "src/types/auth";
import { dateTimeInputFormat, getTodayDateTime, getTodayDateWithOneHour } from "src/utils/date";
import { useGoals } from "src/hooks/form/useGoals";
import { RxCross2 } from "react-icons/rx";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import TaskOffCanvasAssigneeModal from "src/components/Modals/TaskOffCanvasAssigneeModal";
import TaskOffCanvasParticipantsModal from "src/components/Modals/TaskOffCanvasParticipantsModal";
import { SequenceStep } from "src/constants/SequenceSteps";
import { RiArrowDropDownLine, RiDeleteBin6Line } from "react-icons/ri";
import TaskOffCanvasWorkspace from "src/components/Modals/TaskOffCanvasWorkspaceModal";
import QuillEditorWithMentions from "src/components/QuillEditorWithMentions";
import moment from "moment";
import { getRemainingBusinessGoalsFetchAction, getRemainingUserBusinessGoalsFetchAction } from "src/store/apps/global";
import { CreateTask } from "src/store/apps/Goals";
import { htmlToCleanText, InitialSystemPrompt } from "src/utils/SequenceObjectsManipulation";
import MentionClickHandler from "src/components/MentionClickHandler";
import CommonModal from "src/components/Modals/CommonModal";
import DeleteModalComponent from "src/components/DeleteModalComponent";
import { createMentionNotificationData } from "src/business/QuillEditorWithMentionUser";
import { sendUserNotificationAction } from "src/store/apps/notification";
import { useAuth } from "src/hooks/useAuth";
const SelectOne = lazy(() => import("src/components/common/Form/SelectOne"));
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));;
import Button from 'src/components/common/Button'
const WorkspacePlaceholder = domainConfig.logos.favicon
const PlaceholderUserImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/userPlaceholder.png"
import { domainConfig } from "src/hooks/useDomainConfig";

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
interface ITaskCanvasFromProps {
  performanceGoal: {}
  title: string,
  taskdueDate: string,
  percentage: number,
  comments: string[],
  SequenceStep: {
    id: string,
    name: string,
    value: string,
  }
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
  sequenceId?: string
  refetch?: any
  sequenceStatus?: string
}

const CreateSequenceCanvas = ({ show, setShow, selectedParticipants, setSelectedParticipants, selectedAssignee, setSelectedAssignee, selectedWorkspace, setSelectedWorkspace, setCanvasFormData, CanvasFormData, GoalDetails, setGoalDetails, setDescription, description, comments, setComments, performanceGoalId, sequenceId, refetch, sequenceStatus }: ITaskOffCanvas) => {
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
  const [employeeImages, setEmployeeImages] = useState({});

  const validations: Validations = {
    title: { value: CanvasFormData.title, message: "Enter Task Name" },
    description: { value: description, message: "Enter Task Description" },
    taskdueDate: { value: CanvasFormData.taskdueDate, message: "Enter Due Date" }, // Example
    performanceGoal: { value: CanvasFormData.performanceGoal?.value, message: "Select Goal First" }, // Example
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
      taskdueDate: getTodayDateWithOneHour(),
      percentage: 0,
      comments: [],
      dueDate: getTodayDateWithOneHour(),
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
      const sequenceValue = CanvasFormData?.SequenceStep?.value;

      if (sequenceValue === "PHONE_CALL") {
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

      if (sequenceValue === "AUTOMATIC_EMAIL") {
        return {
          emailTemplate: `Welcome To ${domainConfig.brandName}`,
          subject: `Welcome To ${domainConfig.brandName}`
        };
      }
      return {};
    };
    if (location.pathname.includes("/sequence/create-sequence")) {
      setGoalDetails((prevState) => ({
        ...prevState, tasks: [...prevState?.tasks, {
          ...CanvasFormData,
          participants: selectedParticipants,
          description: description,
          assignee: selectedAssignee,
          comments: comments,
          workspace: selectedWorkspace,
          sequenceStepMeta: getSequenceStepMeta()
        }]
      }));
    } else {
      const CreateData = {
        ...(permission['tasksAdmin'] ? {
          participantIds: selectedParticipants?.map((el) => el?._id),
          assigneeId: selectedAssignee?.length ? selectedAssignee[0]._id : null,
          workspaceId: selectedWorkspace?.length ? selectedWorkspace[0]._id : null,
        } : {}),
        title: CanvasFormData.title,
        description: description,
        performanceGoalId: CanvasFormData?.performanceGoal?._id,
        dueDate: CanvasFormData?.taskdueDate,
        percentage: CanvasFormData.percentage,
        sequenceStep: CanvasFormData?.SequenceStep?.value,
        sequenceId: sequenceId,
        sequenceStepMeta: getSequenceStepMeta(),
        source: "SEQUENCE",
        comments: comments?.map((ele) => {
          return {
            text: ele?.text
          }
        }),
      };
      dispatch(CreateTask(CreateData)).then((action: any) => {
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
    }
    setCanvasFormData({
      performanceGoal: { _id: "", value: "", label: "", title: "", description: "" },
      title: "",
      taskdueDate: getTodayDateWithOneHour(),
      percentage: 0,
      comments: [],
      dueDate: getTodayDateWithOneHour(),
      SequenceStep: { id: null, name: "", value: "" }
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

  useEffect(() => {
    getAllGoalsForDropdown()
    if (!permission["BCSAdmin"]) {
      dispatch(getRemainingUserBusinessGoalsFetchAction(dispatch));
    } else {
      dispatch(getRemainingBusinessGoalsFetchAction(dispatch));
    }
  }, []);
  return (
    <>
      <div>
        <Offcanvas show={show} placement="end" className={`offcanvas_taskEdit ${Styles.offcanvas_taskEdit}`} onHide={handleClose}>
          <Offcanvas.Header >
            <Offcanvas.Title>
              <Heading label={"Create a Sequence Step"} variant="heading1" className="f24 graphik-medium" />
              {sequenceStatus === "COMPLETED" ? <div className="justify-content-start text-warning graphik-semiBold f18">Sequence Will Auto-Start When New Steps Are Added</div> : null}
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
                </div>

                {permission['tasksAdmin'] ?
                  <>
                    <div className={Styles.FieldMain}>
                      <p className={` ${Styles.FieldHeading} ${Styles.assignees_Heading} d-flex gap-3 align-items-center`}>
                        <span>Assignee</span>
                        {!selectedAssignee?.length ? <span className="c-primary cursor-pointer" onClick={() => {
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
                  {comments && comments?.map((comment) => (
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
                              {/* <TbEdit className={Styles.EditIcon} onClick={() => setSelectedComment(comment)} /> */}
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
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            </div>
            <div className={Styles.ActionButtonMainWrapper}>
              <Button
                onClick={HandelCanvasSubmit}
                label="Add to Sequence"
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

export default CreateSequenceCanvas;

