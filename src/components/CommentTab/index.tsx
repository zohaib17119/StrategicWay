import React, { lazy, useState, useRef, useEffect, useCallback } from "react";
import "./Comment.css";
import ScrollableFeed from "react-scrollable-feed";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import globalStyles from "src/global.module.scss";
import { BsThreeDots } from "react-icons/bs";
import {
  AiOutlineDelete,
  AiOutlineEdit,
  AiOutlineLike,
  AiOutlineSend,
} from "react-icons/ai";
import { Dropdown, Spinner } from "react-bootstrap";
import { AnnotationComment } from "src/types/workspace";
import moment from "moment";
import { RootState, useAppSelector } from "src/store";
import { useNavigate } from "react-router-dom";
import { useMessages } from "src/hooks/form/useMessages";
import { MentionUser } from "src/types/mentionUser";
import { getUserProfilesDirect } from "src/utils/createUserObj";
import { IoClose } from "react-icons/io5";

const SkeletonLoading = lazy(() => import("../SkeletonLoading"));
import PageSkeletonLoader from "../SkeltonLoaders/WorkspaceCommentsLoader";
import { useAuth } from "src/hooks/useAuth";
import CommonModal from "../Modals/CommonModal";
import DeleteModalComponent from "../common/DeleteModal/DeleteModal";
import LikesTooltip from "./components/LikesTooltip";
import { useCustomEvent } from "@100mslive/react-sdk";

const CommentTab = () => {
  const { addCommentReply, deleteComment, addCommentLike, deleteCommentReply, updateAnnotationComment } = useWorkspace();
  const workspace_file = useAppSelector((state : RootState) => state.Workspace.workspace_file);
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const comments = useAppSelector((state : RootState) => state.Workspace.comments);
  const highlightCommentId = useAppSelector((state : RootState) => state?.Workspace?.highlightCommentId);
  const commentStatus = useAppSelector((state : RootState) => state.Workspace.annotationCommentStatus);
  const { user } = useAuth();
  const navigate = useNavigate();
  const { getDirectChatIdUsingUserIds } = useMessages(null);
  const [reply, setReply] = useState("");
  const [selectedComment, setSelectedComment] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [editComment, setEditComment] = useState<AnnotationComment | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState<MentionUser[]>([]);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(0);
  const [mentionPosition, setMentionPosition] = useState({ top: 0, left: 0 });
  const [mentionStartIndex, setMentionStartIndex] = useState(-1);
  const [searchQuery, setSearchQuery] = useState("");
  const [myUserData, setMyUserData] = useState<MentionUser[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [editText, setEditText] = useState("");
  const mentionListRef = useRef<HTMLDivElement>(null);
  const contentEditableRef = useRef<HTMLDivElement>(null);
  const isUpdatingHtml = useRef(false);
  const commentRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'comment' | 'reply';
    commentId: string;
    replyId?: string;
  } | null>(null);
  const [showLikesModal, setShowLikesModal] = useState(false);
  const [selectedCommentLikes, setSelectedCommentLikes] = useState<string[]>([]);
  const [likeLoading, setLikeLoading] = useState<{ [commentId: string]: boolean }>({});
  const isAnyLikeLoading = Object.values(likeLoading).some(Boolean);
  const [localLikes, setLocalLikes] = useState<{ [commentId: string]: string[] }>({});      

  // Helper function to get user details from participant ID
  const getParticipantDetails = (userId: string) => {
    return workspace?.workspacesession?.participants?.find(
      (participant: any) => participant._id === userId
    ) || (workspace?.hostData?._id === userId ? workspace.hostData : null);
  };

  // Helper function to get likes with user details
  const getLikesWithUserDetails = (likes: string[]) => {
    if (!likes || likes.length === 0) return [];

    return likes.map(userId => {
      const participant = getParticipantDetails(userId);
      return {
        userId,
        firstName: participant?.firstName || "Unknown",
        lastName: participant?.lastName || "User",
        profilePicUrl: participant?.profilePicUrl || "",
      };
    }).filter(user => user.firstName !== "Unknown");
  };

  // Show likes modal
  const showLikesDetails = (likes: string[]) => {
    setSelectedCommentLikes(likes);
    setShowLikesModal(true);
  };

  const handleCommentLikeEvent = useCallback((eventData: any) => {
    if (!eventData?.annotationId || !Array.isArray(eventData.likes)) return;

    setLocalLikes((prev) => ({
      ...prev,
      [eventData.annotationId]: eventData.likes,
    }));
  }, []);
  
  const { sendEvent: sendCommentLikeEvent } = useCustomEvent({
    type: "COMMENT_LIKE_UPDATED",
    onEvent: handleCommentLikeEvent,
  });

  // Fetch users for mentions
  useEffect(() => {
    const loadUsers = async () => {
      setIsLoadingUsers(true);
      try {
        const response = await getUserProfilesDirect();
        const users = response?.data?.result?.map((user) => ({
          userId: user._id,
          name: `${user.firstName} ${user.lastName}`.trim(),
          email: "",
          chatId: user._id,
          profilePicUrl: user.profilePicUrl || '',
        })) || [];
        setMyUserData(users);
        console.log("Fetched users:", users);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
      setIsLoadingUsers(false);
    };
    loadUsers();
  }, []);

  // Handle clicks outside mention list and contenteditable
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        mentionListRef.current && !mentionListRef.current.contains(target) &&
        contentEditableRef.current && !contentEditableRef.current.contains(target)
      ) {
        setShowSuggestions(false);
        setIsEdit(false);
        setEditComment(null);
        setEditText("");
        console.log("Clicked outside, hiding suggestions and canceling edit");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Initialize contenteditable when entering edit mode
  useEffect(() => {
    if (isEdit && editComment && contentEditableRef.current) {
      const formattedText = convertFromStoredFormat(editComment.data.text);
      setEditText(formattedText);
      console.log("Formatted text:", formattedText);
      
      isUpdatingHtml.current = true;
      const htmlContent = rebuildHtmlWithMentions(formattedText, myUserData);
      console.log("Rebuilt HTML:", htmlContent);
      contentEditableRef.current.innerHTML = htmlContent;
      isUpdatingHtml.current = false;
      
      setTimeout(() => {
        if (contentEditableRef.current) {
          contentEditableRef.current.focus();
          const range = document.createRange();
          const sel = window.getSelection();
          range.selectNodeContents(contentEditableRef.current);
          range.collapse(false);
          sel?.removeAllRanges();
          sel?.addRange(range);
          console.log("Cursor set to end of content");
        }
      }, 0);
    }
  }, [isEdit, editComment]);

  // Fix: Ensure comments is always an array before using slice()
  const sortedComments = Array.isArray(comments) 
    ? comments.slice().sort((a, b) => 
        new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime()
      )
    : [];

  const selectForReply = (comment_id: string) => {
    if (comment_id === selectedComment) {
      setSelectedComment("");
      return;
    }
    setSelectedComment(comment_id);
  };

  const deleteFileComment = (fileId: string, annotationId: string) => {
    setDeleteTarget({ type: 'comment', commentId: annotationId });
    setShowDeleteModal(true);
  };

  const deleteReply = (comment_id: string, reply_id: string) => {
    setDeleteTarget({ type: 'reply', commentId: comment_id, replyId: reply_id });
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;

    if (deleteTarget.type === 'comment') {
      deleteComment(workspace_file?._id, {
        data: {
          annotationId: deleteTarget.commentId,
        },
      });
    } else if (deleteTarget.type === 'reply' && deleteTarget.replyId) {
      deleteCommentReply(workspace_file?._id, {
        data: {
          annotationId: deleteTarget.commentId,
          replyId: deleteTarget.replyId,
        },
      });
    }

    setShowDeleteModal(false);
    setDeleteTarget(null);
  };

  const updateAnnotation = async (fileId: string) => {
    if (editComment && contentEditableRef.current) {
      const text = contentEditableRef.current.textContent || "";
      const storedText = convertToStoredFormat(text);
      console.log("Saving stored text:", storedText);
      const updatedComment = {
        ...editComment,
        updatedOn: new Date().toISOString() as unknown as Date,
        data: {
          ...editComment.data,
          text: storedText,
        },
      };
      await updateAnnotationComment(fileId, {
        workspaceId: workspace_file.workspaceId,
        fileId: fileId,
        annotation: updatedComment,
      });
      setEditComment(null);
      setIsEdit(false);
      setShowSuggestions(false);
      setEditText("");
    }
  };

  const cancelEdit = () => {
    setIsEdit(false);
    setEditComment(null);
    setEditText("");
    setShowSuggestions(false);
    console.log("Edit canceled");
  };

  const submitReply = (comment_id: string) => {
    addCommentReply(workspace_file?._id, {
      text: reply,
      annotationId: comment_id,
    }).then(() => setReply(""));
  };

  const addLike = useCallback(
    async (comment_id: string, expression: string) => {
      // show spinner only for this comment
      setLikeLoading((prev) => ({ ...prev, [comment_id]: true }));

      try {
        // 1) Get likes from Redux for this comment
        const commentFromRedux = Array.isArray(comments)
          ? comments.find((c) => c._id === comment_id)
          : undefined;

        const reduxLikes = (commentFromRedux?.data?.likes || []) as string[];

        // 2) Get locally-tracked likes (updated via 100ms events)
        const localLikesForComment = (localLikes[comment_id] || []) as string[];

        // 3) Use UNION of both as the base so we never lose remote likes
        const baseSet = new Set<string>([
          ...reduxLikes,
          ...localLikesForComment,
        ]);

        // 4) Toggle only the current user’s like
        if (user?._id) {
          if (expression === "Like") {
            baseSet.add(user._id);
          } else if (expression === "Dislike") {
            baseSet.delete(user._id);
          }
        }

        const updatedLikes = Array.from(baseSet);

        // 5) Optimistic UI: update local likes
        setLocalLikes((prev) => ({
          ...prev,
          [comment_id]: updatedLikes,
        }));

        // 6) Persist change via API
        await addCommentLike(workspace_file?._id, {
          annotationId: comment_id,
          expression,
        });

        // 7) Broadcast to other peers
        sendCommentLikeEvent({
          annotationId: comment_id,
          likes: updatedLikes,
        });
      } catch (e) {
        console.error(e);
      }
    },
    [addCommentLike, comments, localLikes, sendCommentLikeEvent, user?._id, workspace_file?._id]
  );

  const handleMentionClick = async (userId: string) => {
    if (userId && userId !== user?._id) {
      try {
        console.log("Attempting to navigate to chat for userId:", userId);
        const response = await getDirectChatIdUsingUserIds({
          chatCreatorId: user?._id,
          chatRecipientId: userId,
          businessId: user?.businessId,
        });
        console.log("API response for getDirectChatIdUsingUserIds:", response);
        if (response?.id) {
          console.log("Navigating to chat with ID:", response.id);
          navigate(`/messages/direct/${response.id}`);
        } else {
          console.error("No chat ID returned in response");
        }
      } catch (error) {
        console.error("Error navigating to chat:", error);
      }
    } else {
      console.log("Invalid or self userId, skipping navigation:", userId);
    }
  };

  const renderCommentText = (text: string) => {
    if (!text) return <span></span>;
    const mentionRegex = /\[?@([^|]+)\|([^\]]+)\]?/g;
    let lastIndex = 0;
    const elements: JSX.Element[] = [];
    let match;

    while ((match = mentionRegex.exec(text)) !== null) {
      const [fullMatch, name, userId] = match;
      const startIndex = match.index;

      if (startIndex > lastIndex) {
        elements.push(<span key={`text-${lastIndex}`}>{text.slice(lastIndex, startIndex)}</span>);
      }

      if (name && userId) {
        elements.push(
          <span
            key={`mention-${userId}`}
            className="mention-tag"
            data-user-id={userId}
            onClick={() => handleMentionClick(userId)}
          >
            @{name}
          </span>
        );
      } else {
        elements.push(<span key={`invalid-mention-${startIndex}`}>{fullMatch}</span>);
      }

      lastIndex = startIndex + fullMatch.length;
    }

    if (lastIndex < text.length) {
      elements.push(<span key={`text-remaining-${lastIndex}`}>{text.slice(lastIndex)}</span>);
    }

    return elements;
  };

  const convertFromStoredFormat = (text: string) => {
    return text ? text.replace(/\[?@([^|]+)\|([^\]]+)\]?/g, '@$1') : '';
  };

  const convertToStoredFormat = (text: string) => {
    let storedText = text;
    myUserData.forEach((user) => {
      const regex = new RegExp(`(?<!\\[)@${user.name.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}(?!\\|[^\\]]+\\])\\b`, 'gi');
      storedText = storedText.replace(regex, `[@${user.name}|${user.userId}]`);
    });
    return storedText;
  };

  const rebuildHtmlWithMentions = (text: string, users: MentionUser[]) => {
    let html = text.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    html = html.replace(/\[?@([^|]+)\|([^\]]+)\]?/g, (match, name, userId) => {
      return `<span contenteditable="false" class="mention-tag" data-user-id="${userId}">@${name}</span>`;
    });
    users.forEach((user) => {
      const regex = new RegExp(`(?<!contenteditable="false"[^>]*>)(?<!\\[)@${user.name.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}(?!<\\/span>)(?!\\|[^\\]]+\\])\\b`, 'gi');
      html = html.replace(regex, `<span contenteditable="false" class="mention-tag" data-user-id="${user.userId}">@${user.name}</span>`);
    });
    console.log("Rebuilt HTML:", html);
    return html;
  };

  const handleContentEditableClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.classList.contains("mention-tag") && target.dataset.userId) {
      const userId = target.dataset.userId;
      console.log("Clicked mention in contenteditable, userId:", userId);
      handleMentionClick(userId);
    }
  };

  const getCursorPosition = (element: HTMLElement, selection: Selection) => {
    let position = 0;
    if (!selection.rangeCount) return position;
    const range = selection.getRangeAt(0);
    const preCaretRange = range.cloneRange();
    preCaretRange.selectNodeContents(element);
    preCaretRange.setEnd(range.endContainer, range.endOffset);
    position = preCaretRange.toString().length;
    return position;
  };

  const restoreCursorPosition = (element: HTMLElement, position: number) => {
    const range = document.createRange();
    const sel = window.getSelection();
    let charCount = 0;
    let found = false;

    const traverseNodes = (node: Node): boolean => {
      if (found) return true;
      if (node.nodeType === Node.TEXT_NODE) {
        const textLength = (node.textContent || "").length;
        if (charCount + textLength >= position) {
          const offset = Math.min(position - charCount, textLength);
          range.setStart(node, offset);
          range.collapse(true);
          found = true;
          return true;
        }
        charCount += textLength;
      } else if (node.nodeType === Node.ELEMENT_NODE && (node as HTMLElement).classList.contains("mention-tag")) {
        const textLength = ((node as HTMLElement).textContent || "").length;
        if (charCount + textLength >= position) {
          range.setStartAfter(node);
          range.collapse(true);
          found = true;
          return true;
        }
        charCount += textLength;
      }
      for (const child of node.childNodes) {
        if (traverseNodes(child)) break;
      }
      return found;
    };

    traverseNodes(element);
    if (!found && element.lastChild) {
      range.setStartAfter(element.lastChild);
      range.collapse(true);
    }
    sel?.removeAllRanges();
    sel?.addRange(range);
    console.log("Restored cursor at position:", position);
  };

  const handleAnnotationTextChange = (e: React.FormEvent<HTMLDivElement>) => {
    if (isUpdatingHtml.current) return;
    
    const div = contentEditableRef.current;
    if (!div) return;

    const text = div.textContent || "";
    setEditText(text);
    console.log("ContentEditable text:", text);

    const selection = window.getSelection();
    if (!selection || !selection.focusNode) return;

    const cursorPos = getCursorPosition(div, selection);
    console.log("Cursor position:", cursorPos);

    const beforeCursor = text.substring(0, cursorPos);
    let mentionStart = -1;

    for (let i = beforeCursor.length - 1; i >= 0; i--) {
      if (beforeCursor[i] === '@') {
        const charBefore = i > 0 ? beforeCursor[i - 1] : ' ';
        if (/[\s\n]/.test(charBefore) || i === 0) {
          const textAfterAt = beforeCursor.substring(i + 1);
          if (!textAfterAt.includes(' ') && !textAfterAt.includes('\n')) {
            mentionStart = i;
            break;
          }
        }
      }
    }

    console.log("Mention start index:", mentionStart);
    if (mentionStart !== -1) {
      const searchText = beforeCursor.substring(mentionStart + 1);
      setSearchQuery(searchText);
      setMentionStartIndex(mentionStart);

      const filtered = searchText
        ? myUserData.filter((user) =>
            user.name.toLowerCase().includes(searchText.toLowerCase())
          )
        : myUserData;
      setFilteredUsers(filtered);
      setSelectedSuggestionIndex(0);
      console.log("Filtered users:", filtered, "Search query:", searchText);

      const rect = div.getBoundingClientRect();
      const parentRect = div.closest('.comment_wrapper_qa')?.getBoundingClientRect();
      setMentionPosition({
        top: rect.bottom - (parentRect?.top || 0) + 5,
        left: rect.left - (parentRect?.left || 0),
      });
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    console.log("Key pressed:", e.key);
    if (!showSuggestions) return;

    switch (e.key) {
      case "ArrowUp":
        setSelectedSuggestionIndex(Math.max(0, selectedSuggestionIndex - 1));
        e.preventDefault();
        break;
      case "ArrowDown":
        setSelectedSuggestionIndex(Math.min(filteredUsers.length - 1, selectedSuggestionIndex + 1));
        e.preventDefault();
        break;
      case "Enter":
      case "Tab":
        if (filteredUsers[selectedSuggestionIndex]) {
          insertMention(filteredUsers[selectedSuggestionIndex]);
        }
        e.preventDefault();
        break;
      case "Escape":
        setShowSuggestions(false);
        e.preventDefault();
        break;
    }
  };

  const insertMention = (user: MentionUser) => {
    if (!contentEditableRef.current) {
      console.error("ContentEditable ref is not set");
      return;
    }

    const div = contentEditableRef.current;
    const text = editText;
    const newText = `${text.substring(0, mentionStartIndex)}@${user.name} ${text.substring(mentionStartIndex + searchQuery.length + 1)}`;
    setEditText(newText);
    
    isUpdatingHtml.current = true;
    const htmlContent = rebuildHtmlWithMentions(newText, myUserData);
    console.log("Inserting mention, HTML:", htmlContent);
    div.innerHTML = htmlContent;
    isUpdatingHtml.current = false;
    
    setShowSuggestions(false);
    console.log("Inserted mention, new text:", newText);

    setTimeout(() => {
      if (contentEditableRef.current) {
        contentEditableRef.current.focus();
        const cursorPos = mentionStartIndex + user.name.length + 2;
        restoreCursorPosition(contentEditableRef.current, cursorPos);
        console.log("Cursor set to position after mention:", cursorPos);
      }
    }, 0);
  };

  useEffect(() => {
    if (highlightCommentId && commentRefs.current[highlightCommentId]) {
      commentRefs.current[highlightCommentId]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, [highlightCommentId]);

  // Render likes modal component
  const LikesModalContent = () => {
    const likesWithDetails = getLikesWithUserDetails(selectedCommentLikes);
    
    return (
      <div className="likes-modal-content">
        <h4 style={{ fontWeight: '600' }}>
          Likes ({likesWithDetails.length})
        </h4>
        <div className="likes-list">
          {likesWithDetails.map((user) => (
            <div 
              key={user.userId} 
              className="dflexCenter gap-2"
              style={{ 
                padding: '12px 0', 
                borderBottom: '1px solid #f0f0f0' 
              }}
            >
              <div className={`UserProfileLetter`}>
                {!user.profilePicUrl ? (
                  <p>
                    {user.firstName?.slice(0, 1)}
                    {user.lastName?.slice(0, 1)}
                  </p>
                ) : (
                  <img className="UserProfileImg" src={user.profilePicUrl} alt={`${user.firstName} ${user.lastName}`} />
                )}
              </div>
              <div>
                <p className="f14" style={{ fontWeight: '500' }}>
                  <span className="capitialize_first_letter">{user.firstName}</span>
                  {' '}
                  <span className="capitialize_first_letter">{user.lastName}</span>
                </p>
              </div>
            </div>
          ))}
          {likesWithDetails.length === 0 && (
            <p className="text-center c-gray">No likes yet</p>
          )}
        </div>
      </div>
    );
  };
  useEffect(() => {
    if (commentStatus !== "pending") {
      setLikeLoading({});
    }
  }, [commentStatus]);

  return (
    <div className="comment_wrapper_qa">
      <div className="comment_wepper_ch">
        <SkeletonLoading  loaded={commentStatus !== "pending" || isAnyLikeLoading} loader={<PageSkeletonLoader />}>
          <ScrollableFeed>
            {sortedComments?.length ? (
              sortedComments.map((comment, index) => {
                const effectiveLikes = localLikes[comment._id] || comment.data.likes || [];
                const likesCount = effectiveLikes.length;
                const currentUserLiked = user?._id ? effectiveLikes.includes(user._id) : false;
                const likesWithDetails = getLikesWithUserDetails(effectiveLikes);

                return (
                  <div
                    key={comment?._id}
                    ref={(el) => (commentRefs.current[comment._id] = el)}
                    className={`comment_main_qambar ${highlightCommentId == comment._id ? "flash" : ""}`}
                  >
                    <div>
                      <div className="dflexCenter comment_head">
                        <div className="dflexCenter gap-2 comment_user_info">
                          <div
                            className={`UserProfileLetter`}
                          >
                            {!comment?.createdBy?.profilePicUrl ? (
                              <p >
                                {comment?.createdBy?.firstName?.slice(0, 1)}
                                {comment?.createdBy?.lastName?.slice(0, 1)}
                              </p>
                            ) : (
                              <img
                                src={comment?.createdBy?.profilePicUrl}
                                alt="user_img"
                                className="UserProfileImg"
                              />
                            )}
                          </div>
                          <div className="h3tag dflexCenter align-items-baseline gap-2">
                            <p className="f16">
                              <span className="capitialize_first_letter">
                                {comment?.createdBy?.firstName ?? "John"}
                              </span>
                              <span className="px-2 capitialize_first_letter">
                                {comment?.createdBy?.lastName ?? "Doe"}
                              </span>
                            </p>
                            <p className="f12 graphik-reg c-gray">
                              {moment(comment.createdOn).fromNow()}
                            </p>
                          </div>
                        </div>
                        <div className="comments_options_main">
                          <Dropdown
                            className="comments_option_btn"
                            onToggle={(isOpen) => {
                              if (!isOpen && isEdit && editComment?._id === comment._id) {
                                cancelEdit();
                              }
                            }}
                          >
                            <Dropdown.Toggle
                              id="dropdown-button-dark-example1"
                              variant="transparent"
                            >
                              <BsThreeDots />
                            </Dropdown.Toggle>

                            <Dropdown.Menu variant="light">
                                <Dropdown.Item
                                  className="text-center"
                                  onClick={() => {
                                    if (user?.roleId?.name === "Admin" || comment?.createdBy?._id === user?._id) {
                                      deleteFileComment(workspace_file?._id, comment?._id);
                                    }
                                  }}
                                  style={{
                                    display: "flex",
                                    justifyContent: "space-around",
                                    alignItems: "center",
                                    opacity: user?.roleId?.name === "Admin" || comment?.createdBy?._id === user?._id ? 1 : 0.6,
                                    pointerEvents: user?.roleId?.name === "Admin" || comment?.createdBy?._id === user?._id ? "auto" : "none",
                                  }}
                                >
                                  <button
                                    style={{
                                      background: "none",
                                      border: "none",
                                      padding: 0,
                                      margin: 0,
                                      cursor: user?.roleId?.name === "Admin" || comment?.createdBy?._id === user?._id ? "pointer" : "not-allowed",
                                    }}
                                    disabled={!(user?.roleId?.name === "Admin" || comment?.createdBy?._id === user?._id)}
                                  >
                                    Delete
                                  </button>
                                  <AiOutlineDelete className="f20" />
                                </Dropdown.Item>
                              <Dropdown.Item
                                className="text-center"
                                onClick={() => {
                                  if (user?.roleId?.name === "Admin" || comment?.createdBy?._id === user?._id) {
                                    setIsEdit(true);
                                    setEditComment(comment);
                                  }
                                }}
                                style={{
                                  display: "flex",
                                  justifyContent: "space-around",
                                  alignItems: "center",
                                  opacity: user?.roleId?.name === "Admin" || comment?.createdBy?._id === user?._id ? 1 : 0.6,
                                  pointerEvents: user?.roleId?.name === "Admin" || comment?.createdBy?._id === user?._id ? "auto" : "none",
                                }}
                              >
                                <button
                                  style={{
                                    background: "none",
                                    border: "none",
                                    padding: 0,
                                    margin: 0,
                                    cursor: user?.roleId?.name === "Admin" || comment?.createdBy?._id === user?._id ? "pointer" : "not-allowed",
                                  }}
                                  disabled={!(user?.roleId?.name === "Admin" || comment?.createdBy?._id === user?._id)}
                                >
                                  Edit
                                </button>
                                <AiOutlineEdit className="f20" />
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>
                      </div>
                      {isEdit && editComment?._id === comment._id ? (
                        <div className="comment_input_main">
                        <div className="editor_wrapper">
                          <div
                            ref={contentEditableRef}
                            contentEditable
                            onInput={handleAnnotationTextChange}
                            onKeyDown={handleKeyDown}
                            onClick={handleContentEditableClick}
                            className="content_editable"
                            data-placeholder="Edit annotation..."
                            suppressContentEditableWarning={true}
                          ></div>
                          {showSuggestions && (
                            <div
                              ref={mentionListRef}
                              className="mention_dropdown"
                            >
                              {isLoadingUsers ? (
                                <div className="mention_dropdown_item loading">
                                  Loading users...
                                </div>
                              ) : filteredUsers.length > 0 ? (
                                filteredUsers.map((user, index) => (
                                  <div
                                    key={user.userId}
                                    className={`mention_dropdown_item ${index === selectedSuggestionIndex ? "selected" : ""}`}
                                    onMouseEnter={() => setSelectedSuggestionIndex(index)}
                                    onClick={() => insertMention(user)}
                                  >
                                    {user.name}
                                  </div>
                                ))
                              ) : (
                                <div className="mention_dropdown_item no_users">
                                  No users found
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                        <div className="editor_actions">
                          <IoClose
                            className="cursor-pointer f20 c-secondary"
                            onClick={cancelEdit}
                          />
                          {/* <Button variant="transparent" size="x-small" label="cancel" onClick={cancelEdit} className="cancel_icon f20" /> */}
                          <AiOutlineSend
                            className="cursor-pointer f20 c-secondary"
                            onClick={() => updateAnnotation(workspace_file?._id)}
                          />
                        </div>
                        </div>
                      ) : (
                        <p className="f16 graphik-reg comment-text">
                          {renderCommentText(comment?.data?.text)}
                        </p>
                      )}
                      <>
                        {comment?.data?.replies?.length
                          ? comment?.data?.replies.map((reply) => {
                            return (
                              <div
                                key={reply?._id}
                                className="all_reply_main"
                              >
                                <div className="dflexCenter comment_head">
                                  <div className="dflexCenter gap-2 comment_user_info">
                                    <div className={`UserProfileLetter bg-secondary`} >
                                      {reply.from.profilePicUrl ? (
                                            <img  className="UserProfileImg" src={reply.from.profilePicUrl} alt={`${reply.from.firstName} ${reply.from.lastName}`} />
                                        ) : (
                                            <p >
                                              {reply.from.firstName?.slice(0, 1)}
                                              {reply.from.lastName?.slice(0, 1)}
                                            </p>  
                                        )
                                      }
                                      
                                    </div>
                                    <div className="h3tag dflexCenter align-items-baseline gap-2">
                                      <p className="f16">
                                        <span className="capitialize_first_letter">
                                          {reply.from.firstName ?? "John"}
                                        </span>
                                        <span className="px-2 capitialize_first_letter">
                                          {reply.from.lastName ?? "Doe"}
                                        </span>
                                      </p>
                                      <p className="f12 graphik-reg c-gray">
                                        {moment(reply.createdOn).fromNow()}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="comments_options_main">
                                    <Dropdown className="comments_option_btn">
                                      <Dropdown.Toggle
                                        id="dropdown-button-dark-example1"
                                        variant="transparent"
                                      >
                                        <BsThreeDots />
                                      </Dropdown.Toggle>
                                      <Dropdown.Menu variant="light">
                                        <Dropdown.Item
                                          className="text-center"
                                          style={{
                                            display: "flex",
                                            justifyContent: "space-around",
                                          }}
                                          onClick={() =>
                                            deleteReply(
                                              comment?._id,
                                              reply?._id
                                            )
                                          }
                                        >
                                          <p>Delete</p>
                                          <AiOutlineDelete className="f20" />
                                        </Dropdown.Item>
                                      </Dropdown.Menu>
                                    </Dropdown>
                                  </div>
                                </div>
                                <p className="f16 graphik-reg comment-text">
                                  {renderCommentText(reply.text)}
                                </p>
                              </div>
                            );
                          })
                          : ""}
                      </>
                    </div>
                    <div className="reply_main c-gray mt-2">
                      <div className="dflexCenter gap-1">
                        <span
                          className="f12 cursor-pointer"
                          onClick={() => selectForReply(comment?._id)}
                        >
                          Reply
                        </span>
                        <LikesTooltip likes={likesWithDetails}>
                          <div 
                            className="dflexCenter f14 cursor-pointer like_icon"
                            onClick={() =>
                              !likeLoading[comment._id] &&
                              addLike(
                                comment?._id,
                                currentUserLiked ? "Dislike" : "Like"
                              )
                            }
                            style={{ position: 'relative' }}
                          >
                            {likeLoading[comment._id] ? (
                              <Spinner animation="border" size="sm" />
                            ) : (
                              <AiOutlineLike
                              className="f14"
                              color={
                                currentUserLiked
                                  ? "var(--primary)"
                                  : "grey"
                              }
                            />
                            )}
                            {likesCount > 0 && (
                              <span 
                                className="f12"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  showLikesDetails(effectiveLikes);
                                }}
                                style={{ 
                                  color: currentUserLiked ? "var(--primary)" : "grey",
                                  textDecoration: "underline",
                                  marginLeft: 4,
                                }}
                              >
                                {likesCount}
                              </span>
                            )}
                          </div>
                        </LikesTooltip>
                      </div>
                      {comment?._id === selectedComment && (
                        <div className="comment_input_main dflexCenter mt-2">
                          <input
                            type="text"
                            placeholder="Write Reply.."
                            value={reply}
                            onChange={(e) => setReply(e.target.value)}
                          />
                          <AiOutlineSend
                            className="send_icon cursor-pointer f18 c-secondary"
                            onClick={() => submitReply(comment?._id)}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <span className="d-flex justify-content-center my-3">
                No Annotations Yet!
              </span>
            )}
          </ScrollableFeed>
        </SkeletonLoading>
      </div>
      <CommonModal
        show={showDeleteModal}
        setShow={setShowDeleteModal}
        Component={
          <DeleteModalComponent 
            setShow={setShowDeleteModal} 
            onSubmit={confirmDelete} 
            deleteValueKey={`${deleteTarget?.type === 'comment' ? 'Comment' : 'Reply' }`} 
            deleteValueTitle={deleteTarget?.type === 'comment' ? 'comment' : 'reply'} 
          />
        }
      />
      <CommonModal
        show={showLikesModal}
        setShow={setShowLikesModal}
        Component={<LikesModalContent />}
      />
    </div>
  );
};

export default CommentTab;