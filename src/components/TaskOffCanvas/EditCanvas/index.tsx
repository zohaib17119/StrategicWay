import { useState, lazy, useMemo, Suspense, useEffect, useRef, } from "react";
import { Col, Offcanvas, Row } from "react-bootstrap";
import { FiEdit } from "react-icons/fi";
import { IoAdd } from "react-icons/io5";
import { AiOutlineMinus } from "react-icons/ai";
import Styles from "./styles.module.scss";
import { IUser } from "src/types/auth";
import { dateInputFormat, getTodayDate, getTodayDateWithOneHour } from "src/utils/date";
import Heading from "src/components/common/Heading";
import TaskOffCanvasAssigneeModal from "src/components/Modals/TaskOffCanvasAssigneeModal";
import TaskOffCanvasParticipantsModal from "src/components/Modals/TaskOffCanvasParticipantsModal";
import { RxCross2 } from "react-icons/rx";
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiClock } from "react-icons/hi";
import { DeleteTaskdata, EditTaskData } from "src/store/apps/Goals";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { useGoals } from "src/hooks/form/useGoals";
import moment from "moment";
import TaskOffCanvasWorkspace from "src/components/Modals/TaskOffCanvasWorkspaceModal";
import QuillEditorWithMentions from "src/components/QuillEditorWithMentions";
import MentionClickHandler from "src/components/MentionClickHandler";
import CommonModal from "src/components/Modals/CommonModal";
import DeleteModalComponent from "src/components/DeleteModalComponent";
import { FirebaseServiceInstance } from "src/Services/firebase.service";
import { v4 as uuidv4 } from "uuid";
import { createMentionNotificationData } from "src/business/QuillEditorWithMentionUser";
import { sendUserNotificationAction } from "src/store/apps/notification";
import { useAuth } from "src/hooks/useAuth";
import StatusDropdown from "../StatusDropdown";
import CommentAttachmentsUploader, { UploadedAttachment } from "../CommentAttachmentsUploader";
import { useNavigate } from "react-router";
import { getFileIcon, isImageFile } from "src/utils/file";
import TaskAttachmentsFilePreviewModal from "src/components/Modals/TaskAttachmentsFilePreviewModal";
import QuillEditorComponent from 'src/components/QuillEditorComponent';
import { toast } from "react-toastify";
import { SelfAssessmentJSON } from "src/types/selfAssessment";
import DeveloperSelfAssessmentForm from "../DeveloperSelfAssessmentForm";
import { buildDefaultSelfAssessment } from "src/constants/Task";
import { isSelfAssessmentAllFalse, isSelfAssessmentValid, validateSelfAssessmentRequiredFields } from "src/utils/task";
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));
import Loader from "src/components/Loader";

const Button = lazy(() => import("src/components/common/Button"));
import { domainConfig } from "src/hooks/useDomainConfig";
const PlaceholderUserImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/userPlaceholder.png"
const WorkspacePlaceholder = domainConfig.logos.favicon

// Function to capitalize first letter of each word (like PHP's ucwords)
const ucwords = (str: string | undefined): string => {
  if (!str) return '';
  return str.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
};

interface Validation {
  value: any;
  message: string;
}

interface Validations {
  title: Validation,
  description: Validation,
  taskdueDate: Validation,
  workspace?: Validation;
}

interface ITaskCanvasFromProps {
  title: string,
  taskdueDate: string,
  percentage: number,
  comments: string[]
  history?: any[]
  index?: any,
  _id?: any
  performancegoal?: any
  source?: any
  robiMeta?: any
  qaStatus?: string
  priority?: string
  developerSelfTestChecklist?: any
}
interface ITaskOffCanvas {
  show: boolean;
  setShow: (param: boolean) => void;
  selectedParticipants: any;
  setSelectedParticipants: any;
  selectedAssignee: any;
  setSelectedAssignee: any;
  selectedWorkspace: any
  setSelectedWorkspace: any
  CanvasFormData: ITaskCanvasFromProps
  setCanvasFormData: (param: object) => void
  setGoalDetails: any
  GoalDetails: any
  setDescription: any
  description: any
  comments: any
  setComments: any
  disable?: boolean
  goalType?: string
  performanceGoalId?: string
  refetch?: any
}

const EditCanvas = ({ show, setShow, selectedParticipants, setSelectedParticipants, selectedAssignee, setSelectedAssignee, selectedWorkspace, setSelectedWorkspace, setCanvasFormData, CanvasFormData, GoalDetails, setGoalDetails, setDescription, description, comments, setComments, disable, goalType, performanceGoalId, refetch }: ITaskOffCanvas) => {
  const dispatch = useDispatch<AppDispatch>();
  // @ts-ignore
  const { permission, user } = useAuth();

  const [assigneeModal, setAssigneeModal] = useState(false)
  const [workspaceModal, setWorkspaceModal] = useState(false)
  const [participantsModal, setParticipantsModal] = useState(false)
  const { store: { goalWithTask }, } = useGoals(null);
  const [approveLoader, setApproveLoader] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showTaskDeleteModal, setShowTaskDeleteModal] = useState(false);
  const mentionedUsersInDescriptionRef = useRef([]);
  const mentionedUsersInCommentsRef = useRef([]);
  const taskNameInputRef = useRef<HTMLTextAreaElement>(null);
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
  const [SelectedComment, setSelectedComment] = useState<any>({});
  const [showCommentEditor, setShowCommentEditor] = useState(false);
  const [DeletedCommentsIdsArray, setDeletedCommentsIdsArray] = useState([])
  const [employeeImages, setEmployeeImages] = useState({});
  const [selectedQAStatus, setSelectedQAStatus] = useState<string | null>(null);
  const [priority, setPriority] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showFilePreview, setShowFilePreview] = useState(false);
  // NEW: keep files as a draft until user clicks Save
  const [draftAttachments, setDraftAttachments] = useState<UploadedAttachment[]>([]);
  const [previewFileName, setPreviewFileName] = useState<string>("");
  const [previewFileExtension, setPreviewFileExtension] = useState<string>("");
  const [selfAssessmentJSON, setSelfAssessmentJSON] = useState<SelfAssessmentJSON | null>(null);

  const historyPerPage = 20;
  const [taskHistory, setTaskHistory] = useState<any[]>([]);
  const [displayedHistoryCount, setDisplayedHistoryCount] = useState(20);
  const [isLoadingMoreHistory, setIsLoadingMoreHistory] = useState(false);
  const [isSavingTask, setIsSavingTask] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const historyScrollRef = useRef<HTMLDivElement>(null);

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

  const handleDisableInputs = () => {
    let flag: boolean
    if (goalWithTask?.type) {
      if (!permission['tasksAdmin'] && goalWithTask?.type !== "EMPLOYEE") {
        flag = true
      } else {
        flag = false
      }
    } else {
      if (!permission['tasksAdmin'] && goalWithTask?.type !== "EMPLOYEE") {
        flag = true
      } else {
        flag = false
      }
    }
    return flag
  }

  const validations: Validations = {
    title: { value: CanvasFormData?.title, message: "Enter Task Name" },
    description: { value: description, message: "Enter Task Description" },
    taskdueDate: { value: CanvasFormData?.taskdueDate, message: "Enter Due Date" },
  };
  const [errors, setError] = useState({
    title: { message: "", },
    description: { message: "", },
    taskdueDate: { message: "", },
    workspace: { message: "", },
  });

  const HandleCommentChange = (e: any) => {
    setNewComment({ ...newComment, text: e.target.value });
  };

  // get called by uploader AFTER uploadToS3 resolves
  const handleAddDraftFile = (file: UploadedAttachment) => {
    setDraftAttachments(prev => [...prev, file]);
    setShowCommentEditor(true); // make buttons visible after first file
  };

  const resetDraft = () => {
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
  };

  const saveDraftAsComment = () => {
    const hasText = (newComment?.text || "").trim().length > 0;
    const hasFiles = draftAttachments.length > 0;
    if (!hasText && !hasFiles) return;

    const fileComment = {
      _id: (comments?.length || 0) + 1,
      user: {
        _id: user?._id,
        fullName: `${user?.firstName}  ${user?.lastName}`,
        profilePicUrl: user?.profilePicUrl,
      },
      createdAt: moment().format("MM-DD-YYYY hh:mm a"),
      text: (newComment?.text || "").trim(),
      attachments: draftAttachments, // array of {name,url,mimeType,size,...}
      isNew: true,
    };

    setComments([...(comments || []), fileComment]);
    resetDraft();
  };


  const handleAddComment = () => {
    if (!newComment.text.trim()) return;

    const commentId = uuidv4();
    const commentData = {
      _id: commentId,
      taskId: CanvasFormData._id,
      text: newComment.text,
      createdAt: moment().format("MM-DD-YYYY hh:mm a"),
      user: {
        _id: user._id,
        fullName: `${user.firstName} ${user.lastName}`,
        profilePicUrl: user.profilePicUrl,
      },
      isNew: true, // Mark as new for API processing
    };

    // Add to local state only - will be saved to API when "Save Changes" is clicked
    setComments(prev => [...prev, commentData]);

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
      createdAt: "",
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

  const handleDeleteComment = (comment) => {
    if (comment.isNew) {
      // If it's a new comment (not yet saved to API), just remove from local state
      setComments(prev => prev.filter(c => c._id !== comment._id));
    } else {
      // If it's an existing comment, mark for deletion and remove from local state
      setDeletedCommentsIdsArray(prev => [...prev, comment._id]);
      setComments(prev => prev.filter(c => c._id !== comment._id));
    }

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
  const navigate = useNavigate();
  const handleClose = () => {
    setCanvasFormData({
      title: "",
      taskdueDate: GoalDetails?.dueDate,
      percentage: 0,
      comments: [],
      history: [],
    });
    setDescription("")
    setComments([])
    setSelectedAssignee([]);
    setSelectedWorkspace([]);
    setSelectedParticipants([]);
    setSelfAssessmentJSON([] as any);
    // Clear mention refs
    mentionedUsersInDescriptionRef.current = [];
    mentionedUsersInCommentsRef.current = [];
    setShow(false);
    if (window?.location?.search?.includes(`&preview=true`)) {
      navigate(`/tasks`)
    }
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
        delete updatedErrors.description;
        return updatedErrors;
      });
    }
  };

  const sendMentionNotifications = (mentionedInDesc, mentionedInComments) => {
    // Combine all mentioned users with their sources
    const allMentionedUsers = [
      ...mentionedInDesc.map(user => ({ ...user, source: 'task' })),
      ...mentionedInComments.map(user => ({ ...user, source: 'comment' }))
    ];

    if (allMentionedUsers.length === 0) return;

    // Get unique user IDs (remove duplicates)
    const uniqueMentionedUserIds = Array.from(
      new Set(allMentionedUsers.map(user => user.userId))
    );
    const getNotificationActionMessage = () => {
      const hasTaskMentions = mentionedInDesc.length > 0;
      const hasCommentMentions = mentionedInComments.length > 0;

      if (hasTaskMentions && hasCommentMentions) {
        return 'task and comment';
      } else if (hasCommentMentions) {
        return 'comment';
      } else {
        return 'task';
      }
    };
    const notificationData = createMentionNotificationData(
      uniqueMentionedUserIds,
      `${user?.firstName} ${user?.lastName}`,
      CanvasFormData?._id,
      getNotificationActionMessage()
    );
    dispatch(sendUserNotificationAction(notificationData));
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
    
    if (permission["qaMode"] && !permission['tasksAdmin'] && selectedQAStatus === "READY_TO_TEST") {

      const { valid: fieldsValid, missing } = validateSelfAssessmentRequiredFields(selfAssessmentJSON);

      if (!fieldsValid) {
        toast.error(
          `Please fill the required fields: ${missing.join(", ")}`
        );
        return;
      }

      const allFalse = isSelfAssessmentAllFalse(selfAssessmentJSON);
      const valid = isSelfAssessmentValid(selfAssessmentJSON);

      if (allFalse) {
        toast.warning(
          "Please complete the self-assessment checklist before marking as Ready to Test."
        );
        return;
      }

      if (!valid) {
        toast.warning(
          "Please complete all required self-assessment checks before marking as Ready to Test."
        );
        return;
      }

      const uiux = selfAssessmentJSON?.uiux;
      if (uiux && !Object.values(uiux).some((v) => v === true)) {
        toast.info(
          "UI/UX checks are optional, but frontend work should complete them where applicable."
        );
      }
    }

    if (location.pathname === "/create-goal") {
      setGoalDetails((prevState) => ({ 
        ...prevState, 
        tasks: prevState?.tasks?.map((task, index) => 
          index === CanvasFormData?.index 
            ? { 
                ...task, 
                ...CanvasFormData, 
                participants: selectedParticipants, 
                assignee: selectedAssignee, 
                comments: comments, 
                description: description, 
                workspace: selectedWorkspace,
                qaStatus: selectedQAStatus,
                priority: priority,
                developerSelfTestChecklist: selfAssessmentJSON
              } 
            : task
        ) 
      }));
      setIsSavingTask(false);
    } else {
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
        percentage: CanvasFormData.percentage,
        source: CanvasFormData?.source,
        qaStatus: selectedQAStatus,
        priority: priority,
        developerSelfTestChecklist: selfAssessmentJSON,
        newComments: NewComments?.map((el) => {
          const commentObj: any = {
            performanceGoalId: performanceGoalId,
            taskId: CanvasFormData._id,
            text: el?.text
          };
          
          // Only add attachments if there are actual attachments
          if (Array.isArray(el?.attachments) && el.attachments.length > 0) {
            commentObj.attachments = el.attachments.map(att => ({
              name: att.name,
              type: att.mimeType ? `.${att.mimeType.split('/')[1]}` : att.type || '',
              url: att.url
            }));
          }
          
          return commentObj;
        }),
        commentsToUpdate: UpdatedComments?.map((el) => {
          const commentObj: any = {
            commentId: el?._id,
            text: el?.text
          };
          
          // Include attachments in updates if they exist
          if (Array.isArray(el?.attachments) && el.attachments.length > 0) {
            commentObj.attachments = el.attachments.map(att => ({
              name: att.name,
              type: att.mimeType ? `.${att.mimeType.split('/')[1]}` : att.type || '',
              url: att.url
            }));
          }
          
          return commentObj;
        }),
        commentsToDeleteIds: DeletedCommentsIdsArray
      };

      dispatch(EditTaskData({ id: CanvasFormData._id, UpdateData })).then(async (response) => {
        try {
          // Broadcast new comments to Firebase for real-time sync
          for (const newComment of NewComments) {
            const firebaseCommentData = {
              _id: newComment._id,
              taskId: CanvasFormData._id,
              text: newComment.text,
              createdAt: newComment.createdAt,
              user: newComment.user,
              attachments: newComment.attachments || [],
              isBroadcast: true
            };

            await FirebaseServiceInstance.setDoc(
              FirebaseServiceInstance.doc(FirebaseServiceInstance.firestore, "task-new-comments", newComment._id),
              firebaseCommentData
            );

            // Remove from Firebase after short delay
            setTimeout(async () => {
              try {
                await FirebaseServiceInstance.deleteDoc(
                  FirebaseServiceInstance.doc(FirebaseServiceInstance.firestore, "task-new-comments", newComment._id)
                );
              } catch (cleanupError) {
                console.error("Error cleaning up Firebase broadcast:", cleanupError);
              }
            }, 2000);
          }

          // Broadcast deletions using separate collection
          for (const deletedId of DeletedCommentsIdsArray) {
            const deleteBroadcastId = `delete-${deletedId}-${Date.now()}`;
            const deleteBroadcast = {
              _id: deleteBroadcastId,
              taskId: CanvasFormData._id,
              deletedCommentId: deletedId,
              userId: user._id,
              createdAt: moment().format("MM-DD-YYYY hh:mm a")
            };

            await FirebaseServiceInstance.setDoc(
              FirebaseServiceInstance.doc(FirebaseServiceInstance.firestore, "task-comment-deletes", deleteBroadcastId),
              deleteBroadcast
            );

            // Remove delete broadcast after delay
            setTimeout(async () => {
              try {
                await FirebaseServiceInstance.deleteDoc(
                  FirebaseServiceInstance.doc(FirebaseServiceInstance.firestore, "task-comment-deletes", deleteBroadcastId)
                );
              } catch (cleanupError) {
                console.error("Error cleaning up delete broadcast:", cleanupError);
              }
            }, 2000);
          }

          // Broadcast updates to Firebase for real-time sync
          for (const updatedComment of UpdatedComments) {
            const updateBroadcast = {
              _id: `update-${updatedComment.commentId}-${Date.now()}`,
              taskId: CanvasFormData._id,
              updatedCommentId: updatedComment.commentId,
              text: updatedComment.text,
              attachments: updatedComment.attachments || [],
              userId: user._id,
              createdAt: moment().format("MM-DD-YYYY hh:mm a")
            };

            await FirebaseServiceInstance.setDoc(
              FirebaseServiceInstance.doc(FirebaseServiceInstance.firestore, "task-new-comments", updateBroadcast._id),
              { ...updateBroadcast, isBroadcast: true, action: 'update' }
            );

            // Remove broadcast message after delay
            setTimeout(async () => {
              try {
                await FirebaseServiceInstance.deleteDoc(
                  FirebaseServiceInstance.doc(FirebaseServiceInstance.firestore, "task-new-comments", updateBroadcast._id)
                );
              } catch (cleanupError) {
                console.error("Error cleaning up update broadcast:", cleanupError);
              }
            }, 2000);
          }

        } catch (firebaseError) {
          console.error("Error broadcasting to Firebase:", firebaseError);
        }

        const currentMentionedInDesc = [...mentionedUsersInDescriptionRef.current];
        const currentMentionedInComments = [...mentionedUsersInCommentsRef.current];
        mentionedUsersInDescriptionRef.current = [];
        mentionedUsersInCommentsRef.current = [];
        // Send notifications using the captured data
        sendMentionNotifications(currentMentionedInDesc, currentMentionedInComments);

          refetch();
          setIsSavingTask(false);
        }).catch((error) => {
          console.error("Error saving task:", error);
          setIsSavingTask(false);
        });
    }

    setCanvasFormData({
      title: "",
      taskdueDate: getTodayDateWithOneHour(),
      percentage: 0,
      comments: [],
      history: [],
    });
    setDescription("")
    setComments([])
    setSelectedAssignee([]);
    setSelectedWorkspace([]);
    setSelectedParticipants([]);
    setDeletedCommentsIdsArray([]);
    setSelectedQAStatus(null);
    setPriority(null);
    setDraftAttachments([]);
    setSelfAssessmentJSON(null);
    setShow(false)
  };

  const HandleTaskDelete = (CanvasFormData) => {
    if (location.pathname === "/create-goal") {
      setGoalDetails((prevState) => ({ ...prevState, tasks: GoalDetails?.tasks?.filter((el, index) => index !== CanvasFormData?.index) }))
    }

    if (!CanvasFormData._id) {
      setShowTaskDeleteModal(false);
      return;
    }
    
    dispatch(DeleteTaskdata(CanvasFormData._id)).then(() => {
      refetch()
    });

    setCanvasFormData({
      title: "",
      taskdueDate: getTodayDateWithOneHour(),
      percentage: 0,
      comments: [],
      history: [],
    });
    setDescription("")
    setComments([])
    setSelectedAssignee([]);
    setSelectedParticipants([]);
    setSelectedQAStatus(null);
    setPriority(null);
    setShowTaskDeleteModal(false);
    setShow(false)
  }

  const handleDeleteButton = () => {
    if (permission['tasksAdmin'] && goalWithTask?.type === "ORGANIZATION") {
      return <Button onClick={() => setShowTaskDeleteModal(true)} label="Delete Task" color="secondary" variant="filled" customClasses="px-5" />
    }

    if (!permission['tasksAdmin'] && goalWithTask?.type === "ORGANIZATION") {
      return null
    }

    if (!permission['tasksAdmin'] && goalWithTask?.type === "EMPLOYEE") {
      return <Button onClick={() => setShowTaskDeleteModal(true)} label="Delete Task" color="secondary" variant="filled" customClasses="px-5" />
    }
  }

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
    if (!reject) setApproveLoader(true)
    const NewComments = comments?.filter((el) => el?.isNew === true)
    const UpdatedComments = comments?.filter((el) => el?.isUpdated === true)
    const UpdateData = {
      ...(permission['tasksAdmin'] ? {
        participantIds: selectedParticipants?.map((el) => el?._id),
        assigneeId: selectedAssignee?.length ? selectedAssignee[0]._id : null,
        workspaceId: selectedWorkspace?.length ? selectedWorkspace[0]._id : null,
        qaStatus: selectedQAStatus,
        priority: priority,
      } : {}),
      title: CanvasFormData.title,
      description: description,
      performanceGoalId: performanceGoalId,
      dueDate: CanvasFormData?.taskdueDate,
      developerSelfTestChecklist: selfAssessmentJSON,
      percentage: reject ? 0 : CanvasFormData.percentage,
      robiMeta: {
        ...CanvasFormData.robiMeta,
        approved: reject ? false : true,
        acknowledged: true
      },
      newComments: NewComments?.map((el) => {
        const commentObj: any = {
          performanceGoalId: performanceGoalId,
          taskId: CanvasFormData._id,
          text: el?.text
        };
        
        if (Array.isArray(el?.attachments) && el.attachments.length > 0) {
          commentObj.attachments = el.attachments.map(att => ({
            name: att.name,
            type: att.mimeType ? `.${att.mimeType.split('/')[1]}` : att.type || '',
            url: att.url
          }));
        }
        
        return commentObj;
      }),
      commentsToUpdate: UpdatedComments?.map((el) => {
        const commentObj: any = {
          commentId: el?._id,
          text: el?.text
        };
        
        if (Array.isArray(el?.attachments) && el.attachments.length > 0) {
          commentObj.attachments = el.attachments.map(att => ({
            name: att.name,
            type: att.mimeType ? `.${att.mimeType.split('/')[1]}` : att.type || '',
            url: att.url
          }));
        }
        
        return commentObj;
      }),
      commentsToDeleteIds: DeletedCommentsIdsArray
    };
    dispatch(EditTaskData({ id: CanvasFormData._id, UpdateData })).then(() => {
      CanvasFormData.robiMeta = { ...CanvasFormData?.robiMeta, approved: reject ? false : true }
      refetch()
      setShow(false);
    }).finally(() => setApproveLoader(false))
  }

  useEffect(() => {
    if (!CanvasFormData._id) return;

    const deleteQuery = FirebaseServiceInstance.query(
      FirebaseServiceInstance.collection(FirebaseServiceInstance.firestore, "task-comment-deletes"),
      FirebaseServiceInstance.where("taskId", "==", CanvasFormData._id)
    );

    const unsubscribeDeletes = FirebaseServiceInstance.onSnapshot(deleteQuery, (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        const doc = change.doc.data();

        // Only process delete broadcasts from other users
        if (doc.userId === user._id) return;

        if (change.type === "added") {
          // Remove the deleted comment from local state in real-time
          setComments((prev) => prev.filter(c => c._id !== doc.deletedCommentId));
        }
      });
    });

    return () => unsubscribeDeletes();
  }, [CanvasFormData._id, user._id]);

  useEffect(() => {
    if (show && CanvasFormData._id) {
      // Initialize status and priority from existing task data
      setSelectedQAStatus(CanvasFormData.qaStatus || null);
      setPriority(CanvasFormData.priority || null);
      setSelfAssessmentJSON( CanvasFormData.developerSelfTestChecklist || null);
      
      // Comments should already have attachments from the API
      // Make sure they're marked as old comments
      if (comments && comments.length > 0) {
        setComments(comments.map(comment => ({
          ...comment,
          isOld: true,
          attachments: comment.attachments || []
        })));
      }
    }
  }, [show, CanvasFormData._id]);

  useEffect(() => {
    if (!CanvasFormData._id) return;

    const q = FirebaseServiceInstance.query(
      FirebaseServiceInstance.collection(FirebaseServiceInstance.firestore, "task-new-comments"),
      FirebaseServiceInstance.where("taskId", "==", CanvasFormData._id)
    );

    const unsubscribe = FirebaseServiceInstance.onSnapshot(q, (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        const doc = change.doc.data();

        // Only process broadcast messages from other users
        if (!doc.isBroadcast || doc.user?._id === user._id || doc.userId === user._id) return;

        if (change.type === "added") {
          if (doc.action === 'update') {
            // Handle update broadcast
            setComments((prev) => prev.map(c =>
              c._id === doc.updatedCommentId
                ? { ...c, text: doc.text, isUpdated: true }
                : c
            ));
          } else {
            // Handle new comment broadcast
            setComments((prev) => {
              if (!prev.some(c => c._id === doc._id)) {
                return [...prev, { ...doc, isOld: true }].sort((a, b) =>
                  new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
                );
              }
              return prev;
            });
          }
        }
      });
    });

    return () => unsubscribe();
  }, [CanvasFormData._id, user._id]);

  useEffect(() => {
    if (CanvasFormData?.history && Array.isArray(CanvasFormData.history) && CanvasFormData.history.length > 0) {
      setTaskHistory(CanvasFormData.history);
      setDisplayedHistoryCount(20); // Reset to initial load count when history changes
    } else {
      setTaskHistory([]);
      setDisplayedHistoryCount(20);
    }
    // Reset showHistory when task changes
    setShowHistory(false);
  }, [CanvasFormData?.history, CanvasFormData?._id]);

  // Infinite scroll handler for history
  useEffect(() => {
    if (!showHistory || !historyScrollRef.current) return;

    const scrollContainer = historyScrollRef.current;
    const handleScroll = () => {
      if (isLoadingMoreHistory) return;

      const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;

      // Load more when user scrolls to 80% of the container
      if (scrollPercentage >= 0.8) {
        const filteredHistory = taskHistory
          .filter((historyItem) => historyItem?.event?.description)
          .sort((a, b) => {
            const dateA = new Date(a.createdAt || a.updatedAt || 0).getTime();
            const dateB = new Date(b.createdAt || b.updatedAt || 0).getTime();
            return dateB - dateA;
          });

        if (displayedHistoryCount < filteredHistory.length) {
          setIsLoadingMoreHistory(true);
          // Simulate a small delay for better UX
          setTimeout(() => {
            setDisplayedHistoryCount(prev => Math.min(prev + historyPerPage, filteredHistory.length));
            setIsLoadingMoreHistory(false);
          }, 300);
        }
      }
    };

    scrollContainer.addEventListener('scroll', handleScroll);
    return () => scrollContainer.removeEventListener('scroll', handleScroll);
  }, [showHistory, taskHistory, displayedHistoryCount, isLoadingMoreHistory]);

  // Move cursor to end of task name input when modal opens or title changes
  useEffect(() => {
    if (show && taskNameInputRef.current) {
      setTimeout(() => {
        if (taskNameInputRef.current) {
          const length = taskNameInputRef.current.value.length;
          taskNameInputRef.current.setSelectionRange(length, length);
          taskNameInputRef.current.focus();
        }
      }, 0);
    }
  }, [show, CanvasFormData?.title]);

  return (
    <>
      {isSavingTask && (
        <div className={Styles.saveLoaderOverlay}>
          <Loader />
        </div>
      )}
      <div>
        <Offcanvas show={show} placement="end" className={`offcanvas_taskEdit ${Styles.offcanvas_taskEdit}`} onhide={handleClose} >
          <Offcanvas.Header  >
            <Offcanvas.Title>
              <Heading label="Edit Task" variant="heading1" className="f24 graphik-medium" />
            </Offcanvas.Title>
            <div className={Styles.HeaderActions}>
              {taskHistory && taskHistory.length > 0 && (
                <>
                  <button
                    className={Styles.HistoryToggleButton}
                    onClick={() => setShowHistory(!showHistory)}
                    title={showHistory ? "Hide History" : "Show History"}
                  >
                    <HiClock color={showHistory ? "var(--primary)" : "var(--gray)"} />
                  </button>
                </>
              )}
              <button
                className={Styles.CloseButton}
                onClick={handleClose}
                title="Close"
              >
                <RxCross2 />
              </button>
            </div>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <div className={Styles.CanvasBodyMainWrapper}>
              {/* Goal and Task Name are always visible */}
              <div>
                <div className={Styles.FieldHeading}>Goal</div>
                <input type="text" className={Styles.FieldInput} value={GoalDetails?.businessGoal?.title ? GoalDetails?.businessGoal?.title : "No Goal Selected"} disabled />
              </div>
              <div className={`${Styles.FieldMain}`}>
                <div className={`${Styles.FieldHeading} d-flex gap-3 align-items-center`}>
                  <span>Task Name</span>
                  {!showHistory && <span className="c-primary cursor-pointer"><FiEdit /></span>}
                </div>
                <textarea
                  ref={taskNameInputRef}
                  value={showHistory ? ucwords(CanvasFormData?.title) : CanvasFormData?.title}
                  name="title"
                  onChange={handleChange}
                  className={Styles.TaskNameInput}
                  placeholder="Input task title"
                  disabled={handleDisableInputs() || showHistory}
                />
                {errors?.title?.message ? <div className="justify-content-start text-danger graphik-reg">{errors?.title?.message}</div>
                  : null}
              </div>

              {!showHistory && (
                <>
                  {permission['qaMode'] && CanvasFormData?._id && (
                    <div>
                      <div className={Styles.FieldHeading}>Task Id</div>
                      <input type="text" className={Styles.FieldInput} value={CanvasFormData._id ? CanvasFormData._id.slice(-6) : "No Id Found"} disabled />
                    </div>
                  )}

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
                    disabled={handleDisableInputs()}
                    onChange={handleChange}
                    className={`${Styles.FieldInput} w-25`}
                    placeholder="Select due date"
                  />
                  {errors?.taskdueDate?.message ? <div className="justify-content-start text-danger graphik-reg">{errors?.taskdueDate?.message}</div>
                    : null}
                </div>

                {/* {permission['tasksAdmin'] ?  */}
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
                {goalType !== "EMPLOYEE" ?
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
                  : null}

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
                  <div className={`my-3 ${Styles.ProgressbarMainWrapper}`}>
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
                    placeholder="Edit Description..."
                    customClass="quillEditorSize-rim"
                    taskId={CanvasFormData?._id}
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
                          clearLabel="No Status"
                          width="100%"
                        />
                      </div>
                    </Col>
                  )}
                  {permission['qaMode'] && permission['tasksAdmin'] && (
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
                          clearLabel="No Priority"
                          width="100%"
                        />
                      </div>
                    </Col>
                  )}
                </Row>

                <Row>
                  {permission["qaMode"] && !permission['tasksAdmin'] && selectedQAStatus === "READY_TO_TEST" && (
                    <div className={Styles.FieldMain}>
                      <div className={`${Styles.FieldHeading} d-flex align-items-center`}>
                        <span className="c-gray">Self Assessment</span>
                      </div>
                        <DeveloperSelfAssessmentForm
                          value={selfAssessmentJSON}
                          onChange={setSelfAssessmentJSON}
                          canEdit={!!permission["qaMode"]}
                          currentUser={user}
                          ticketShortId={CanvasFormData?._id ? CanvasFormData._id.slice(-6) : ""}
                        />
                    </div>
                  )}
                  {permission["qaMode"] && permission['tasksAdmin'] && selectedQAStatus === "READY_TO_TEST" && (
                      <div className={Styles.FieldMain}>
                        <div className={`${Styles.FieldHeading} d-flex align-items-center`}>
                          <span className="c-gray">Self Assessment</span>
                        </div>
                        <DeveloperSelfAssessmentForm
                          value={selfAssessmentJSON}
                          onChange={() => {}}
                          canEdit={false}
                          currentUser={user}
                          ticketShortId={CanvasFormData?._id ? CanvasFormData._id.slice(-6) : ""}
                        />
                      </div>
                    )}
                </Row>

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
                      customClass="quillEditorSize-rim c-black mb-2"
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
                  <div className="mb-2">
                    <CommentAttachmentsUploader onAttachmentReady={handleAddDraftFile} />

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
                                  setDraftAttachments(prev => prev.filter((_, i) => i !== idx))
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
                </div>
                <br />
                {(showCommentEditor || draftAttachments.length > 0 || (newComment?.text || "").trim().length > 0) && (
                  <div className={Styles.CommentActionsRow}>
                    <div className={Styles.CommentActionsSpacer} />
                    <div className={Styles.CommentActionsButtons}>
                      <button className={Styles.commentBtn} onClick={saveDraftAsComment}>
                        Save
                      </button>
                      <button className={Styles.commentBtn} onClick={resetDraft}>
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
                <div className="position-relative mb-5">
                  {comments && comments?.map((comment) => {
                    return (
                      <div key={comment?._id} className={`${Styles.FieldHeading} my-3 align-items-center`}>
                        <div className={`${Styles.CmntHead} d-flex align-items-center`}>
                          <div className="position-absolute" style={{ right: '0' }}>
                            {SelectedComment?._id === comment?._id ? (
                              <div>
                                <Button label="Save" variant="transparent" onClick={handleSaveEditedComment} />
                                <Button label="Cancel" variant="transparent" onClick={() => setSelectedComment({})} />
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
                            <>
                              <MentionClickHandler
                                comment={comment?.text}
                                isActive={show}
                                dependencies={[CanvasFormData._id, comments, selectedAssignee, selectedWorkspace]}
                                className={Styles.commentBoxScroll}
                              />
                            </>
                          )
                          }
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
                    )
                  }
                  )}
                </div>
                </>
              )}
              {/* History Section - Show only when showHistory is true */}
              {showHistory && taskHistory && taskHistory.length > 0 && (() => {
                const filteredHistory = taskHistory
                  .filter((historyItem) => historyItem?.event?.description)
                  .sort((a, b) => {
                    const dateA = new Date(a.createdAt || a.updatedAt || 0).getTime();
                    const dateB = new Date(b.createdAt || b.updatedAt || 0).getTime();
                    return dateB - dateA; // Newest first
                  });

                const displayedHistory = filteredHistory.slice(0, displayedHistoryCount);
                const hasMore = displayedHistoryCount < filteredHistory.length;

                return (
                  <div className={`${Styles.FieldMain} mt-4`}>
                    <div className={`${Styles.FieldHeading} d-flex align-items-center justify-content-between mb-3`}>
                      <span className="c-gray">Task History</span>
                      {filteredHistory.length > 0 && (
                        <span className={Styles.HistoryCount}>
                          Showing {displayedHistory.length} of {filteredHistory.length} {filteredHistory.length === 1 ? 'record' : 'records'}
                        </span>
                      )}
                    </div>
                    <div
                      ref={historyScrollRef}
                      className={Styles.HistoryTableWrapper}
                    >
                      <table className={Styles.HistoryTable}>
                        <thead>
                          <tr>
                            <th className={Styles.HistoryTableHeader}>#</th>
                            <th className={Styles.HistoryTableHeader}>Description</th>
                            <th className={Styles.HistoryTableHeader}>Date & Time</th>
                          </tr>
                        </thead>
                        <tbody>
                          {displayedHistory.map((historyItem, index) => {
                            const description = historyItem?.event?.description || '';
                            const serialNumber = index + 1;

                            return (
                              <tr key={historyItem?._id || index} className={Styles.HistoryTableRow}>
                                <td className={Styles.HistoryTableCell}>{serialNumber}</td>
                                <td className={Styles.HistoryTableCell}>{description}</td>
                                <td className={Styles.HistoryTableCell}>{moment(historyItem?.createdAt || historyItem?.updatedAt).format('DD/MM/YYYY HH:mm')}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                      {hasMore && (
                        <div className={Styles.HistoryLoadingMore}>
                          {isLoadingMoreHistory ? (
                            <span>Loading more...</span>
                          ) : (
                            <span>Scroll down to load more</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
            {!showHistory && (
              <div className={Styles.ActionButtonMainWrapper}>
                {handleDeleteButton()}
                <Button
                  onClick={HandelCanvasSubmit}
                  label="Save Changes"
                  color="primary"
                  variant="filled"
                  customClasses="px-5"
                  disable={disable || isSavingTask}
                  isLoading={isSavingTask}
                />
              </div>
            )}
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
        <CommonModal
          show={showTaskDeleteModal}
          setShow={setShowTaskDeleteModal}
          Component={
            <DeleteModalComponent
              setShow={setShowTaskDeleteModal}
              onSubmit={() => HandleTaskDelete(CanvasFormData)}
              confirmationTitle="task"
              title={CanvasFormData?.title}
              isHTMLText={false}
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
      </Suspense>
    </>

  );
};

export default EditCanvas;
