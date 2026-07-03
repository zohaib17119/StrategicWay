import { useEffect, useRef, useState, memo } from "react";
import { useSelector } from "react-redux";
import { ReactZoomPanPinchRef, TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { IWorkspaceFile } from "src/types/workspace";
import { imageExtenions, audioExtenions, videoExtenions } from "src/utils/fileextenions";
import Annotation from "react-image-annotation";
import { PointSelector } from "react-image-annotation/lib/selectors";
import AudioPlayer from "../AudioPlayer";
import DocumentViewer from "src/components/DocumentViewer";
import { SendMessageToUsers } from "src/types/notification";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import { useDispatch } from "react-redux";
import { sendUserNotificationAction } from "src/store/apps/notification";
import CommonModal from "src/components/Modals/CommonModal";
import "../style.css";
import { useSearchParams } from "react-router-dom";
import { use100Ms } from "src/hooks/use100Ms";
import uniq from "lodash/uniq";
import { useNavigate } from "react-router-dom";
import { MentionUser } from "src/types/mentionUser";
import { getUserProfilesDirect } from "src/utils/createUserObj";
import { useMessages } from "src/hooks/form/useMessages";
import { useAuth } from "src/hooks/useAuth";
import Button from "src/components/common/Button";
import { domainConfig } from "src/hooks/useDomainConfig";

interface PreviewFileProps {
    workspace_file: IWorkspaceFile;
    hideAnnotations: boolean;
    transformComponentRef?: React.RefObject<ReactZoomPanPinchRef>;
    zoomClicked?: boolean;
    screenModal?: boolean;
    setScreenModal?: (param: boolean) => void;
    workspace_file_name?: string;
}

const PreviewFile = ({ workspace_file_name, workspace_file, hideAnnotations, transformComponentRef, zoomClicked, screenModal, setScreenModal }: PreviewFileProps) => {
    const { addComment, getComment, highlightFileComment } = useWorkspace();
    const comments = useAppSelector((state: RootState) => state.Workspace.comments);
    const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
    const commentStatus = useAppSelector((state : RootState) => state.Workspace.annotationCommentStatus);
    
  const { permission, user } = useAuth();
    const { LocalPeer } = use100Ms();
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const [annotations, setAnnotations] = useState([]);
    const annotationRef = useRef(null);
    const [param] = useSearchParams();
    const fileId = param.get("file_id");
    const { IsSidebarOpen } = useSelector((state: any) => state.LayoutActions);
    const [annotation, setAnnotation] = useState({});
    const [isDragging, setIsDragging] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isShow, setIsShow] = useState(false);
    const [annotationFormPosition, setAnnotationFormPosition] = useState({ x: 0, y: 0 });
    const [comment, setComment] = useState("");
    const [focusedCommentIndex, setFocusedCommentIndex] = useState(null);
    const videoRef = useRef(null);
    const { getDirectChatIdUsingUserIds } = useMessages(null);

    // Mention-specific states
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [filteredUsers, setFilteredUsers] = useState<MentionUser[]>([]);
    const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(0);
    const [mentionPosition, setMentionPosition] = useState({ top: 0, left: 0 });
    const [mentionStartIndex, setMentionStartIndex] = useState(-1);
    const [searchQuery, setSearchQuery] = useState("");
    const [myUserData, setMyUserData] = useState<MentionUser[]>([]);
    const [isLoadingUsers, setIsLoadingUsers] = useState(true);
    const mentionListRef = useRef<HTMLDivElement>(null);
    const contentEditableRef = useRef<HTMLDivElement>(null);
    const annotationFormRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        getComment(fileId);
    }, [fileId]);

    useEffect(() => {
        if (comments?.length > 0) {
            setAnnotations(comments);
        } else {
            setAnnotations([]);
        }
    }, [comments]);

    // Fetch users for mentions
    useEffect(() => {
        const loadUsers = async () => {
            setIsLoadingUsers(true);
            try {
                const response = await getUserProfilesDirect();
                const users = response?.data?.result?.map((user) => ({
                    userId: user._id,
                    name: `${user.firstName} ${user.lastName}`.trim(),
                    email: user?.email || '',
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

    // 2. Add this useEffect for clicking outside (similar to mention list closing):
    useEffect(() => {
        const handleClickOutsideAnnotationForm = (e: MouseEvent) => {
            if (
                isShow &&
                annotationFormRef.current &&
                !annotationFormRef.current.contains(e.target as Node)
            ) {
                setIsShow(false);
                setComment("");
                if (contentEditableRef.current) {
                    contentEditableRef.current.innerHTML = "";
                }
            }
        };

        document.addEventListener("mousedown", handleClickOutsideAnnotationForm);
        return () => {
            document.removeEventListener("mousedown", handleClickOutsideAnnotationForm);
        };
    }, [isShow]);


    // Handle clicks outside mention list
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (mentionListRef.current && !mentionListRef.current.contains(e.target as Node)) {
                setShowSuggestions(false);
                console.log("Clicked outside, hiding suggestions");
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Handle click in contenteditable for mentions
    const handleContentEditableClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const target = e.target as HTMLElement;
        if (target.classList.contains("mention-tag") && target.dataset.userId) {
            const userId = target.dataset.userId;
            console.log("Clicked mention in contenteditable, userId:", userId);
            handleMentionClick(userId);
        }
    };

    // Handle input in contenteditable
    const handleAnnotationTextChange = (e: React.FormEvent<HTMLDivElement>) => {
        const div = contentEditableRef.current;
        if (!div) return;

        const text = div.textContent || "";
        setComment(text);
        console.log("ContentEditable text:", text);

        const selection = window.getSelection();
        if (!selection || !selection.focusNode) return;

        const cursorPos = getCursorPosition(div, selection);
        console.log("Cursor position:", cursorPos);

        const beforeCursor = text.substring(0, cursorPos);
        let mentionStart = -1;

        // Rebuild HTML with mentions
        div.innerHTML = rebuildHtmlWithMentions(text, myUserData);

        // Check for new mention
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
            const parentRect = div.closest('.annotation-wrapper')?.getBoundingClientRect();
            setMentionPosition({
                top: rect.bottom - (parentRect?.top || 0) + 5,
                left: rect.left - (parentRect?.left || 0),
            });
            console.log("Mention position:", { top: rect.bottom - (parentRect?.top || 0) + 5, left: rect.left - (parentRect?.left || 0) });
            setShowSuggestions(true);
        } else {
            setShowSuggestions(false);
        }

        // Restore cursor position
        restoreCursorPosition(div, cursorPos);
    };

    // Rebuild HTML preserving mentions
    const rebuildHtmlWithMentions = (text: string, users: MentionUser[]) => {
        let html = text;
        users.forEach((user) => {
            const regex = new RegExp(`(?<=^|\\s)@${user.name.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'gi');
            html = html.replace(regex, `<span contenteditable="false" class="mention-tag" data-user-id="${user.userId}" style="color: #0000FF; text-decoration: underline; cursor: pointer;">@${user.name}</span>`);
        });
        return html;
    };

    // Get cursor position in contenteditable
    const getCursorPosition = (element: HTMLElement, selection: Selection) => {
        let position = 0;
        const range = selection.getRangeAt(0);
        const preCaretRange = range.cloneRange();
        preCaretRange.selectNodeContents(element);
        preCaretRange.setEnd(range.endContainer, range.endOffset);
        position = preCaretRange.toString().length;
        return position;
    };

    // Restore cursor position
    const restoreCursorPosition = (element: HTMLElement, position: number) => {
        const range = document.createRange();
        const sel = window.getSelection();
        let charCount = 0;
        let found = false;

        const traverseNodes = (node: Node) => {
            if (found) return;
            if (node.nodeType === Node.TEXT_NODE) {
                const textLength = (node.textContent || "").length;
                if (charCount + textLength >= position) {
                    range.setStart(node, position - charCount);
                    range.collapse(true);
                    found = true;
                } else {
                    charCount += textLength;
                }
            } else {
                for (const child of node.childNodes) {
                    traverseNodes(child);
                    if (found) break;
                }
            }
        };

        traverseNodes(element);
        if (!found && element.lastChild) {
            range.setStartAfter(element.lastChild);
            range.collapse(true);
        }
        sel?.removeAllRanges();
        sel?.addRange(range);
    };

    // Handle keydown for mention navigation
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

    // Insert mention into contenteditable
    const insertMention = (user: MentionUser) => {
        if (!contentEditableRef.current) {
            console.error("ContentEditable ref is not set");
            return;
        }

        const div = contentEditableRef.current;
        const text = comment;
        const newText = `${text.substring(0, mentionStartIndex)}@${user.name} ${text.substring(mentionStartIndex + searchQuery.length + 1)}`;
        setComment(newText);
        div.innerHTML = rebuildHtmlWithMentions(newText, myUserData);
        setShowSuggestions(false);
        // Focus contenteditable and set cursor after mention
        setTimeout(() => {
            if (contentEditableRef.current) {
                contentEditableRef.current.focus();
                const cursorPos = mentionStartIndex + user.name.length + 2; // Account for @name + space
                restoreCursorPosition(contentEditableRef.current, cursorPos);
                console.log("Cursor set to position:", cursorPos);
            }
        }, 0);
    };

    // Handle click on mention in annotations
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

    // Parse mentions for rendering in annotations
    const renderCommentText = (text: string) => {
        const mentionRegex = /\[@([^|]+)\|([^\]]+)\]/g;
        let lastIndex = 0;
        const elements: JSX.Element[] = [];
        let match;

        while ((match = mentionRegex.exec(text)) !== null) {
            const [fullMatch, name, userId] = match;
            const startIndex = match.index;

            if (startIndex > lastIndex) {
                elements.push(<span key={`text-${lastIndex}`}>{text.slice(lastIndex, startIndex)}</span>);
            }

            elements.push(
                <span
                    key={`mention-${userId}`}
                    className="mention-tag"
                    data-user-id={userId}
                    style={{
                        color: "#0000FF",
                        fontWeight: 500,
                        cursor: "pointer",
                        textDecoration: "underline",
                        margin: "0 2px",
                    }}
                    onClick={() => handleMentionClick(userId)}
                >
                    @{name}
                </span>
            );

            lastIndex = startIndex + fullMatch.length;
        }

        if (lastIndex < text.length) {
            const remainingText = text.slice(lastIndex);
            let lastRemainingIndex = 0;
            const remainingRegex = /@(\w+)/g;

            while ((match = remainingRegex.exec(remainingText)) !== null) {
                const [fullMatch, name] = match;
                const startIndex = match.index;

                if (startIndex > lastRemainingIndex) {
                    elements.push(
                        <span key={`text-remaining-${lastRemainingIndex}`}>
                            {remainingText.slice(lastRemainingIndex, startIndex)}
                        </span>
                    );
                }

                const user = myUserData.find((u) => u.name.toLowerCase() === name.toLowerCase());
                if (user) {
                    elements.push(
                        <span
                            key={`mention-remaining-${user.userId}`}
                            className="mention-tag"
                            data-user-id={user.userId}
                            style={{
                                color: "#0000FF",
                                fontWeight: 500,
                                cursor: "pointer",
                                textDecoration: "underline",
                                margin: "0 2px",
                            }}
                            onClick={() => handleMentionClick(user.userId)}
                        >
                            @{name}
                        </span>
                    );
                } else {
                    elements.push(<span key={`text-mention-${startIndex}`}>{fullMatch}</span>);
                }

                lastRemainingIndex = startIndex + fullMatch.length;
            }

            if (lastRemainingIndex < remainingText.length) {
                elements.push(
                    <span key={`text-remaining-${lastRemainingIndex}`}>
                        {remainingText.slice(lastRemainingIndex)}
                    </span>
                );
            }
        }

        return elements;
    };

    // Convert comment to stored format
    const convertToStoredFormat = (text: string) => {
        let storedText = text;
        myUserData.forEach((user) => {
            const regex = new RegExp(`@${user.name.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'gi');
            storedText = storedText.replace(regex, `[@${user.name}|${user.userId}]`);
        });
        return storedText;
    };

    // Modified onChange to handle annotation input
    const onChange = (annotation) => {
        console.log("Annotation changed:", annotation);
        setAnnotation(annotation);
        if (Object.keys(annotation).length > 0) {
            setIsDragging(false);
        } else {
            setIsDragging(true);
        }
    };

    // Modified onSubmit to handle mentions
    const onSubmit = async (annotation) => {
        const { geometry, data } = annotation;
        setAnnotation({});
        const storedText = convertToStoredFormat(comment);
        const payload = {
            workspaceId: workspace_file.workspaceId,
            fileId: workspace_file._id,
            annotation: {
                data: {
                    ...data,
                    id: new Date().valueOf(),
                    text: storedText,
                    type: "Image",
                },
                geometry: { ...geometry, height: 5, width: 5 },
            },
        };
        console.log("Submitting annotation:", payload);
        const response = await addComment(payload);

        if (response) {
            const CoHostAndParticipants = workspace?.workspacesession?.participants?.map((el) => el?._id);
            const FilterWorkspacePeoples = uniq([...CoHostAndParticipants, workspace?.host]).filter((el) => el !== user?._id);
            // Find mentioned users in the comment text
           const mentionedUserIds = myUserData.filter(user => comment.includes(`@${user.name}`)).map(user => user.userId);
           const addAnnotationnotification: SendMessageToUsers = {
                userIds: FilterWorkspacePeoples,
                type: "notification",
                title: `Workspace File Annotation Added`,
                notificationMessage: `added a new annotation in ${workspace_file?.name}`,
                body: `added a new annotation in ${workspace_file?.name}`,
                isInApp: true,
                isPush: true,
                isSilent: false,
                button_action: {
                    url: `/workspacesfile/preview?file_id=${fileId}&workspace_id=${response?.payload?.data?.workspaceId}`,
                    buttonText: "View File",
                },
                inAppRedirect: `/workspacesfile/preview?file_id=${fileId}&workspace_id=${response?.payload?.data?.workspaceId}`,
                icon: "",
                sound: "sound",
                click_action: "view File"
            };
            if (mentionedUserIds && mentionedUserIds.length > 0) {
                const MentionUsernotification: SendMessageToUsers = {
                    isInApp: true,
                    isPush: true,
                    userIds: mentionedUserIds,
                    type: "notification",
                    notificationMessage: `${user?.name || user?.firstName} mentioned you in a workspace file`,
                    title: `You have been mentioned`,
                    icon: domainConfig.logos.favicon,
                    body: `${user?.name || user?.firstName} mentioned you in a workspace file`,
                    sound: "sound",
                    isSilent: false,
                    click_action: "",
                    notificationType: 'WORKSPACE',
                    button_action: {
                        url: `/workspacesfile/preview?file_id=${fileId}&workspace_id=${response?.payload?.data?.workspaceId}`,
                        buttonText: "View File",
                    },
                    inAppRedirect: `/workspacesfile/preview?file_id=${fileId}&workspace_id=${response?.payload?.data?.workspaceId}`,
                    inAppIcon: domainConfig.logos.favicon
                };
                dispatch(sendUserNotificationAction(MentionUsernotification));
            }
            dispatch(sendUserNotificationAction(addAnnotationnotification));
            setComment("");
            if (contentEditableRef.current) {
                contentEditableRef.current.innerHTML = "";
            }
        }
    };

    const handleMouseMove = (e) => {
        const rect = e?.currentTarget?.getBoundingClientRect();
        const offsetX = e?.clientX - rect?.x;
        const offsetY = e?.clientY - rect?.y;
        setPosition({
            x: (offsetX / rect.width) * 100,
            y: (offsetY / rect.height) * 100,
        });
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const saveAnnotations = async () => {
        const storedText = convertToStoredFormat(comment);
        const data = {
            data: {
                id: new Date().valueOf(),
                text: storedText,
                type: "Video",
            },
            geometry: {
                height: 5,
                width: 5,
                duration: videoRef?.current?.currentTime?.toString(),
                type: "RECTANGLE",
                ...annotationFormPosition,
            },
        };

        const payload = {
            workspaceId: workspace_file.workspaceId,
            fileId: workspace_file._id,
            annotation: data,
        };
        
        const response = await addComment(payload);
        
        if (response) {
            const CoHostAndParticipants = workspace?.workspacesession?.participants?.map((el) => el?._id);
            const FilterWorkspacePeoples = uniq([...CoHostAndParticipants, workspace?.host]).filter((el) => el !== user?._id);
            
            // Find mentioned users in the comment text
            const mentionedUserIds = myUserData.filter(user => comment.includes(`@${user.name}`)).map(user => user.userId);
            
            const addAnnotationnotification: SendMessageToUsers = {
                userIds: FilterWorkspacePeoples,
                type: "notification",
                title: `Workspace File Annotation Added`,
                notificationMessage: `added a new annotation in ${workspace_file?.name}`,
                body: `added a new annotation in ${workspace_file?.name}`,
                isInApp: true,
                isPush: true,
                isSilent: false,
                button_action: {
                    url: `/workspacesfile/preview?file_id=${fileId}&workspace_id=${response?.payload?.data?.workspaceId}`,
                    buttonText: "View File",
                },
                inAppRedirect: `/workspacesfile/preview?file_id=${fileId}&workspace_id=${response?.payload?.data?.workspaceId}`,
                icon: "",
                sound: "sound",
                click_action: "view File"
            };
            
            if (mentionedUserIds && mentionedUserIds.length > 0) {
                const MentionUsernotification: SendMessageToUsers = {
                    isInApp: true,
                    isPush: true,
                    userIds: mentionedUserIds,
                    type: "notification",
                    notificationMessage: `${user?.name || user?.firstName} mentioned you in a workspace file`,
                    title: `You have been mentioned`,
                    icon: domainConfig.logos.favicon,
                    body: `${user?.name || user?.firstName} mentioned you in a workspace file`,
                    sound: "sound",
                    isSilent: false,
                    click_action: "",
                    notificationType: 'WORKSPACE',
                    button_action: {
                        url: `/workspacesfile/preview?file_id=${fileId}&workspace_id=${response?.payload?.data?.workspaceId}`,
                        buttonText: "View File",
                    },
                    inAppRedirect: `/workspacesfile/preview?file_id=${fileId}&workspace_id=${response?.payload?.data?.workspaceId}`,
                    inAppIcon: domainConfig.logos.favicon
                };
                dispatch(sendUserNotificationAction(MentionUsernotification));
            }
            dispatch(sendUserNotificationAction(addAnnotationnotification));            
            setComment("");
            if (contentEditableRef.current) {
                contentEditableRef.current.innerHTML = "";
            }
        }
        
        setIsShow(false);
    };

    const handleCommentClick = (timestamp) => {
        videoRef.current.currentTime = timestamp;
        videoRef?.current?.pause();
    };

    if (imageExtenions?.includes(workspace_file?.extension)) {
        return (
            <>
                <style>
                    {`
                        div[data-placeholder]:empty:before {
                            content: attr(data-placeholder);
                            color: #999;
                        }
                    `}
                </style>
                {isDragging && (
                    <div
                        style={{
                            position: "absolute",
                            backgroundColor: "#bdbdbd90",
                            color: "#fff",
                            padding: "5px",
                            borderRadius: "5px",
                            userSelect: "none",
                            left: position.x - (IsSidebarOpen ? 440 : 170),
                            top: position.y - (IsSidebarOpen ? 100 : 100),
                            zIndex: 10,
                        }}
                    >
                        Click and Drag to annotate
                    </div>
                )}
                <div
                    onMouseMove={(e) => {
                        const offsetX = e?.clientX;
                        const offsetY = e?.clientY;
                        setPosition({
                            x: offsetX,
                            y: offsetY,
                        });
                    }}
                    onMouseLeave={handleMouseUp}
                    style={{ position: "relative", cursor: "pointer" }}
                >
                    <section className={`border annotation-wrapper border-1 py-2`} style={{ position: "relative" }}>
                        {zoomClicked ? (
                            <TransformWrapper
                                initialScale={1}
                                wheel={{ disabled: true }}
                                panning={{ disabled: true }}
                                doubleClick={{ disabled: true }}
                                pinch={{ disabled: true }}
                                ref={transformComponentRef}
                            >
                                {({ zoomIn, zoomOut }) => (
                                    <>
                                        <TransformComponent>
                                            <Annotation
                                                className={`annotaton_container`}
                                                ref={annotationRef}
                                                src={workspace_file?.url}
                                                alt="Two pebbles anthropomorphized holding hands"
                                                annotations={annotations}
                                                type={PointSelector.type}
                                                value={annotation}
                                                onChange={onChange}
                                                onSubmit={onSubmit}
                                                disableAnnotation={true}
                                                renderHighlight={(e) =>
                                                    renderHighlight(e, highlightFileComment, hideAnnotations)
                                                }
                                                renderContent={(e) => (
                                                    <div
                                                        key={e.annotation.data.id}
                                                        style={{
                                                            background: "#fff",
                                                            color: "#000",
                                                            padding: 10,
                                                            position: "absolute",
                                                            fontSize: 16,
                                                            left: `${e.annotation.geometry.x + 1}%`,
                                                            top: `${e.annotation.geometry.y + 3}%`,
                                                            borderRadius: 10,
                                                            zIndex: 10,
                                                        }}
                                                    >
                                                        {renderCommentText(e.annotation.data.text)}
                                                    </div>
                                                )}
                                                renderEditor={({ annotation, onChange, onSubmit }) => (
                                                    <div
                                                        style={{
                                                            position: "absolute",
                                                            left: `${annotation.geometry.x + 1}%`,
                                                            top: `${annotation.geometry.y + 3}%`,
                                                            background: "#fff",
                                                            padding: 10,
                                                            borderRadius: 5,
                                                            zIndex: 1000,
                                                            minWidth: "220px",
                                                        }}
                                                    >
                                                        <div
                                                            ref={contentEditableRef}
                                                            contentEditable
                                                            onInput={handleAnnotationTextChange}
                                                            onKeyDown={handleKeyDown}
                                                            onClick={handleContentEditableClick}
                                                            onFocus={() => console.log("ContentEditable focused")}
                                                            style={{
                                                                width: "200px",
                                                                minHeight: "60px",
                                                                padding: "5px",
                                                                borderRadius: "4px",
                                                                border: "1px solid #ccc",
                                                                outline: "none",
                                                                whiteSpace: "pre-wrap",
                                                                overflowY: "auto",
                                                            }}
                                                            data-placeholder="Add a description"
                                                        ></div>
                                                        {showSuggestions && (
                                                            <div
                                                                ref={mentionListRef}
                                                                style={{
                                                                    position: "absolute",
                                                                    top: "80px",
                                                                    left: "0px",
                                                                    background: "#ffffff",
                                                                    border: "1px solid #e0e0e0",
                                                                    borderRadius: "6px",
                                                                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                                                    zIndex: 1001,
                                                                    minWidth: "200px",
                                                                    maxHeight: "200px",
                                                                    overflowY: "auto",
                                                                    padding: "5px 0",
                                                                    visibility: showSuggestions ? "visible" : "hidden",
                                                                }}
                                                            >
                                                                {isLoadingUsers ? (
                                                                    <div style={{ padding: "10px", color: "#555", fontSize: "14px", textAlign: "center" }}>
                                                                        Loading users...
                                                                    </div>
                                                                ) : filteredUsers.length > 0 ? (
                                                                    filteredUsers.map((user, index) => (
                                                                        <div
                                                                            key={user.userId}
                                                                            style={{
                                                                                padding: "10px 15px",
                                                                                cursor: "pointer",
                                                                                background: index === selectedSuggestionIndex ? "#e6f0ff" : "#fff",
                                                                                color: "#000",
                                                                                fontSize: "14px",
                                                                                transition: "background 0.2s ease",
                                                                            }}
                                                                            onMouseEnter={() => setSelectedSuggestionIndex(index)}
                                                                            onClick={() => insertMention(user)}
                                                                        >
                                                                            {user.name}
                                                                        </div>
                                                                    ))
                                                                ) : (
                                                                    <div style={{ padding: "10px", color: "#555", fontSize: "14px", textAlign: "center" }}>
                                                                        No users found
                                                                    </div>
                                                                )}
                                                            </div>
                                                        )}
                                                        <Button
                                                            onClick={() => {
                                                                const storedText = convertToStoredFormat(comment);
                                                                onSubmit({ ...annotation, data: { ...annotation.data, text: storedText } });
                                                            }}
                                                            label="Submit"
                                                            isLoading={commentStatus == "pending"}
                                                            className="p-0"
                                                            customClasses="addAnnotationBtn"
                                                        />
                                                    </div>
                                                )}
                                            />
                                        </TransformComponent>
                                    </>
                                )}
                            </TransformWrapper>
                        ) : (
                            <Annotation
                                className={`annotaton_container`}
                                ref={annotationRef}
                                src={workspace_file?.url}
                                alt="Two pebbles anthropomorphized holding hands"
                                annotations={annotations}
                                type={PointSelector.type}
                                value={annotation}
                                onChange={onChange}
                                onSubmit={onSubmit}
                                disableOverlay={(LocalPeer?.roleName !== "host") && (LocalPeer?.roleName !== "contributor") && (LocalPeer?.roleName !== "cohost")}
                                disableAnnotation={(LocalPeer?.roleName !== "host") && (LocalPeer?.roleName !== "contributor") && (LocalPeer?.roleName !== "cohost")}
                                renderHighlight={(e) =>
                                    renderHighlight(e, highlightFileComment, hideAnnotations)
                                }
                                renderContent={(e) => (
                                    <div
                                        key={e.annotation.data.id}
                                        style={{
                                            background: "#fff",
                                            color: "#000",
                                            padding: 10,
                                            position: "absolute",
                                            fontSize: 16,
                                            left: `${e.annotation.geometry.x + 1}%`,
                                            top: `${e.annotation.geometry.y + 3}%`,
                                            borderRadius: 10,
                                            zIndex: 10,
                                        }}
                                    >
                                        {renderCommentText(e.annotation.data.text)}
                                    </div>
                                )}
                                renderEditor={({ annotation, onChange, onSubmit }) => (
                                    <div
                                        style={{
                                            position: "absolute",
                                            left: `${annotation.geometry.x + 1}%`,
                                            top: `${annotation.geometry.y + 3}%`,
                                            background: "#fff",
                                            padding: 10,
                                            borderRadius: 5,
                                            zIndex: 1000,
                                            minWidth: "220px",
                                        }}
                                    >
                                        <div
                                            ref={contentEditableRef}
                                            contentEditable
                                            onInput={handleAnnotationTextChange}
                                            onKeyDown={handleKeyDown}
                                            onClick={handleContentEditableClick}
                                            onFocus={() => console.log("ContentEditable focused")}
                                            style={{
                                                width: "200px",
                                                minHeight: "60px",
                                                padding: "5px",
                                                borderRadius: "4px",
                                                border: "1px solid #ccc",
                                                outline: "none",
                                                whiteSpace: "pre-wrap",
                                                overflowY: "auto",
                                            }}
                                            data-placeholder="Add a description"
                                        ></div>
                                        {showSuggestions && (
                                            <div
                                                ref={mentionListRef}
                                                style={{
                                                    position: "absolute",
                                                    top: "80px",
                                                    left: "0px",
                                                    background: "#ffffff",
                                                    border: "1px solid #e0e0e0",
                                                    borderRadius: "6px",
                                                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                                    zIndex: 1001,
                                                    minWidth: "200px",
                                                    maxHeight: "200px",
                                                    overflowY: "auto",
                                                    padding: "5px 0",
                                                    visibility: showSuggestions ? "visible" : "hidden",
                                                }}
                                            >
                                                {isLoadingUsers ? (
                                                    <div style={{ padding: "10px", color: "#555", fontSize: "14px", textAlign: "center" }}>
                                                        Loading users...
                                                    </div>
                                                ) : filteredUsers.length > 0 ? (
                                                    filteredUsers.map((user, index) => (
                                                        <div
                                                            key={user.userId}
                                                            style={{
                                                                padding: "10px 15px",
                                                                cursor: "pointer",
                                                                background: index === selectedSuggestionIndex ? "#e6f0ff" : "#fff",
                                                                color: "#000",
                                                                fontSize: "14px",
                                                                transition: "background 0.2s ease",
                                                            }}
                                                            onMouseEnter={() => setSelectedSuggestionIndex(index)}
                                                            onClick={() => insertMention(user)}
                                                        >
                                                            {user.name}
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div style={{ padding: "10px", color: "#555", fontSize: "14px", textAlign: "center" }}>
                                                        No users found
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                        <Button
                                            onClick={() => {
                                                const storedText = convertToStoredFormat(comment);
                                                onSubmit({ ...annotation, data: { ...annotation.data, text: storedText } });
                                            }}
                                            label="Submit"
                                            isLoading={commentStatus == "pending"}
                                            className="p-0"
                                            customClasses="addAnnotationBtn"
                                        />
                                    </div>
                                )}
                            />
                        )}
                    </section>
                </div>
                <CommonModal
                    fullScreen={true}
                    header="Preview"
                    size="full-screen"
                    show={screenModal}
                    setShow={setScreenModal}
                    Component={
                        <div className="modal-fullscreen-container">
                            <img fetchPriority="high" decoding="async"className="modal-image" src={workspace_file?.url} alt="worspace image" />
                        </div>
                    }
                />
            </>
        );
    } else if (audioExtenions?.includes(workspace_file?.extension)) {
        return (
            <>
                <div
                    className="workspaces_preview_main mt-2"
                    style={{ position: "relative" }}
                >
                    <AudioPlayer
                        annotations={annotations}
                        audioFile={workspace_file?.url}
                        waveHeight={200}
                    />
                </div>
            </>
        );
    } else if (videoExtenions?.includes(workspace_file?.extension)) {
        return (
            <>
            <style>
                {`
                    div[data-placeholder]:empty:before {
                        content: attr(data-placeholder);
                        color: #999;
                    }
                `}
            </style>
                <div
                    className="workspaces_preview_main mt-2"
                    style={{ position: "relative" }}
                >
                    <div style={{ position: "relative" }}>
                        <video
                            ref={videoRef}
                            src={workspace_file?.url}
                            controls
                            style={{ width: "100%", display: "block", margin: "0 auto" , maxHeight: '490px', minHeight: 'auto'}}
                        />
                        
                        {/* Clickable overlay for annotations */}
                        {(LocalPeer?.roleName === "host" || LocalPeer?.roleName === "contributor" || LocalPeer?.roleName === "cohost") && !isShow && (
                            <div
                                onMouseMove={(e) => {
                                    const rect = e.currentTarget.getBoundingClientRect();
                                    const offsetX = e.clientX - rect.left;
                                    const offsetY = e.clientY - rect.top;
                                    const newPosition = {
                                        x: (offsetX / rect.width) * 100,
                                        y: (offsetY / rect.height) * 100,
                                    };
                                    setPosition(newPosition);
                                    setIsDragging(true);
                                }}
                                onMouseLeave={() => setIsDragging(false)}
                                onClick={(e) => {
                                    const rect = e.currentTarget.getBoundingClientRect();
                                    const offsetX = e.clientX - rect.left;
                                    const offsetY = e.clientY - rect.top;
                                    const clickPosition = {
                                        x: (offsetX / rect.width) * 100,
                                        y: (offsetY / rect.height) * 100,
                                    };
                                    console.log("Overlay clicked at position:", clickPosition);
                                    setAnnotationFormPosition(clickPosition);
                                    setIsShow(true);
                                    setIsDragging(false);
                                }}
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: "70px", // Leave space for video controls
                                    cursor: "crosshair",
                                    zIndex: 5,
                                }}
                            >
                                {/* Drag instruction tooltip */}
                                {isDragging && (
                                    <div
                                        style={{
                                            position: "absolute",
                                            backgroundColor: "#bdbdbd90",
                                            color: "#fff",
                                            padding: "5px",
                                            borderRadius: "5px",
                                            userSelect: "none",
                                            left: position?.x + "%",
                                            top: position?.y + "%",
                                            transform: "translate(-50%, -120%)",
                                            zIndex: 10,
                                            pointerEvents: "none",
                                        }}
                                    >
                                        Click to annotate
                                    </div>
                                )}
                            </div>
                        )}
                        
                        {/* Existing annotation markers - Only show if hideAnnotations is false */}
                        {!hideAnnotations && annotations.map((annotation, index: number) => {
                            if (
                                videoRef?.current?.currentTime >=
                                parseInt(annotation.geometry?.duration) &&
                                videoRef?.current?.currentTime <
                                parseInt(annotation.geometry?.duration) + 1
                            ) {
                                return (
                                    <div
                                        key={annotation._id}
                                        onClick={() => {
                                            highlightFileComment(annotation._id);
                                        }}
                                        onMouseOver={() => {
                                            setFocusedCommentIndex(index);
                                        }}
                                        onMouseLeave={() => {
                                            setFocusedCommentIndex(null);
                                        }}
                                        style={{
                                            backgroundColor: "var(--primary)",
                                            height: "20px",
                                            width: "20px",
                                            borderRadius: 100,
                                            position: "absolute",
                                            userSelect: "none",
                                            left: annotation?.geometry?.x + "%",
                                            top: annotation?.geometry?.y + "%",
                                            zIndex: 10,
                                        }}
                                    ></div>
                                );
                            } else {
                                return null;
                            }
                        })}
                        
                        {/* Annotation editor form */}
                        {isShow && (LocalPeer?.roleName === "host" || LocalPeer?.roleName === "contributor" || LocalPeer?.roleName === "cohost") && (
                            <div
                                ref={annotationFormRef}
                                style={{
                                    position: "absolute",
                                    // If x position is more than 70%, position from right, otherwise from left
                                    ...(annotationFormPosition.x > 70 
                                        ? { right: `${100 - annotationFormPosition.x}%` }
                                        : { left: `${annotationFormPosition.x}%` }
                                    ),
                                    top: `${annotationFormPosition.y}%`,
                                    // Adjust transform based on position
                                    transform: annotationFormPosition.x > 70 ? "translateY(-50%)" : "translate(-50%, -50%)",
                                    background: "#fff",
                                    padding: 10,
                                    borderRadius: 5,
                                    zIndex: 1000,
                                    minWidth: "220px",
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                                }}
                            >
                                <div
                                    ref={contentEditableRef}
                                    contentEditable
                                    onInput={handleAnnotationTextChange}
                                    onKeyDown={handleKeyDown}
                                    onClick={handleContentEditableClick}
                                    style={{
                                        width: "200px",
                                        minHeight: "60px",
                                        padding: "5px",
                                        borderRadius: "4px",
                                        border: "1px solid #ccc",
                                        outline: "none",
                                        whiteSpace: "pre-wrap",
                                        overflowY: "auto",
                                    }}
                                    data-placeholder="Add a description"
                                ></div>
                                
                                {/* Mention suggestions dropdown */}
                                {showSuggestions && (
                                    <div
                                        ref={mentionListRef}
                                        style={{
                                            position: "absolute",
                                            top: "80px",
                                            left: "0px",
                                            background: "#ffffff",
                                            border: "1px solid #e0e0e0",
                                            borderRadius: "6px",
                                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                            zIndex: 1001,
                                            minWidth: "200px",
                                            maxHeight: "200px",
                                            overflowY: "auto",
                                            padding: "5px 0",
                                        }}
                                    >
                                        {isLoadingUsers ? (
                                            <div style={{ padding: "10px", color: "#555", fontSize: "14px", textAlign: "center" }}>
                                                Loading users...
                                            </div>
                                        ) : filteredUsers.length > 0 ? (
                                            filteredUsers.map((user, index) => (
                                                <div
                                                    key={user.userId}
                                                    style={{
                                                        padding: "10px 15px",
                                                        cursor: "pointer",
                                                        background: index === selectedSuggestionIndex ? "#e6f0ff" : "#fff",
                                                        color: "#000",
                                                        fontSize: "14px",
                                                        transition: "background 0.2s ease",
                                                    }}
                                                    onMouseEnter={() => setSelectedSuggestionIndex(index)}
                                                    onClick={() => insertMention(user)}
                                                >
                                                    {user.name}
                                                </div>
                                            ))
                                        ) : (
                                            <div style={{ padding: "10px", color: "#555", fontSize: "14px", textAlign: "center" }}>
                                                No users found
                                            </div>
                                        )}
                                    </div>
                                )}
                                
                                <div style={{ marginTop: "5px", display: "flex", gap: "5px" }}>
                                    <Button
                                        onClick={saveAnnotations}
                                        label="Submit"
                                        isLoading={commentStatus == "pending"}
                                        className="p-0"
                                        customClasses="addAnnotationBtn"
                                    />
                                    <Button
                                        onClick={() => {
                                            setIsShow(false);
                                            setComment("");
                                            if (contentEditableRef.current) {
                                                contentEditableRef.current.innerHTML = "";
                                            }
                                        }}
                                        variant="outlined"
                                        label="Cancel"
                                        className="p-0"
                                        customClasses="addAnnotationBtn"
                                    />
                                </div>
                            </div>
                        )}
                        
                        {/* Hovered comment display - Only show if hideAnnotations is false */}
                        {!hideAnnotations && focusedCommentIndex != null && (
                            <div
                                key={annotations[focusedCommentIndex].data.id}
                                style={{
                                    background: "#fff",
                                    color: "#000",
                                    padding: 10,
                                    position: "absolute",
                                    fontSize: 16,
                                    left: `${annotations[focusedCommentIndex]?.geometry?.x}%`,
                                    top: `${annotations[focusedCommentIndex]?.geometry?.y}%`,
                                    transform: "translate(-50%, calc(-100% - 10px))", // Position ABOVE marker with 10px gap
                                    borderRadius: 10,
                                    zIndex: 100,
                                    pointerEvents: "none",
                                    maxWidth: "250px",
                                    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                                    wordWrap: "break-word",
                                }}
                            >
                                {renderCommentText(annotations[focusedCommentIndex].data.text)}
                            </div>
                        )}
                        
                        {/* Timeline markers - Only show if hideAnnotations is false */}
                        {!hideAnnotations && (
                            <div
                                style={{
                                    width: "95%",
                                    height: 10,
                                    display: "flex",
                                    alignSelf: "center",
                                    marginLeft: "2.5%",
                                }}
                            >
                                {annotations.map((comment, index) => {
                                    return (
                                        <div
                                            key={index}
                                            onClick={() =>
                                                handleCommentClick(parseInt(comment?.geometry?.duration))
                                            }
                                            style={{
                                                position: "absolute",
                                                bottom: "5px",
                                                left: videoRef?.current
                                                    ? `calc(${(parseInt(comment?.geometry?.duration) /
                                                        videoRef.current.duration) * 97}%)`
                                                    : "0px",
                                                width: "20px",
                                                height: "20px",
                                                borderBottomLeftRadius: "50%",
                                                borderBottomRightRadius: "50%",
                                                borderTopRightRadius: "50%",
                                                backgroundColor: "var(--primary)",
                                                cursor: "pointer",
                                                transform: "rotate(45deg)",
                                                zIndex: 20,
                                            }}
                                        />
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </>
        );
    } else {
        return <DocumentViewer url={workspace_file?.url} extension={workspace_file?.extension} />;
    }
};

const Box = ({ children, geometry, style }) => (
    <div
        style={{
            ...style,
            position: "absolute",
            left: `${geometry.x}%`,
            top: `${geometry.y}%`,
            height: "20px",
            width: "20px",
            borderRadius: 100,
            backgroundColor: "var(--primary)",
            borderColor:'var(--primary)',
            zIndex: 10,
        }}
    >
        {children}
    </div>
);

function renderHighlight({ annotation, active }, highlightFileComment, hideAnnotations) {
    const { geometry } = annotation;
    if (!geometry) return null;

    if (hideAnnotations) return;

    return (
        <div
            onClick={() => {
                highlightFileComment(annotation._id);
            }}
        >
            <Box
                key={annotation.data.id}
                geometry={geometry}
                style={{
                    border: "solid 3px red",
                    boxShadow: active && "0 0 20px 20px rgba(255, 255, 255, 0.3) inset",
                }}
            >
                <></>
            </Box>
        </div>
    );
}

export default memo(PreviewFile);