import React, { useEffect, useRef, useState, useCallback } from "react";
import ReactQuill, { Quill } from "react-quill";
import { useNavigate } from "react-router-dom";
import "react-quill/dist/quill.snow.css";
import "./style.css";
import { AppDispatch } from "src/store";
import {
  MentionBlot,
  convertMentionsToStyled,
} from "src/utils/createUserObj";
import { MentionUser, QuillEditorWithMentionsProps } from "src/types/mentionUser";
import { sendUserNotificationAction } from "src/store/apps/notification";
import { useDispatch } from "react-redux";
import { useMessages } from "src/hooks/form/useMessages";

import {
  preprocessMentionHTML,
  findMentionBoundaries,
  filterUsersByQuery,
  calculateMentionPosition,
  fetchAndFormatUsers,
  handleMentionKeyboardNavigation,
  initializeEditorContent,
  processMentionInsertion,
  shouldShowMentionSuggestions,
  createMentionClickHandler,
  attachMentionClickHandlers,
  handleEditorContentChange,
  applyMentionStylesAndHandlers,
  createOutsideClickHandler,
} from "src/business/QuillEditorWithMentionUser";
import { useAuth } from "src/hooks/useAuth";

// Register the custom blot
Quill.register(MentionBlot);

// Global cache to prevent multiple API calls across all component instances
let globalUsersCache: MentionUser[] | null = null;
let globalLoadingPromise: Promise<MentionUser[]> | null = null;
let globalCacheTimestamp: number = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes cache

// Global function to get users with caching
const getCachedUsers = async (): Promise<MentionUser[]> => {
  const now = Date.now();

  // Check if cache is still valid
  if (globalUsersCache && (now - globalCacheTimestamp) < CACHE_DURATION) {
    return globalUsersCache;
  }

  // If already loading, return the same promise
  if (globalLoadingPromise) {
    return globalLoadingPromise;
  }

  // Start loading
  globalLoadingPromise = fetchAndFormatUsers();

  try {
    const users = await globalLoadingPromise;
    globalUsersCache = users;
    globalCacheTimestamp = now;
    return users;
  } catch (error) {
    // Clear cache on error
    globalUsersCache = null;
    globalCacheTimestamp = 0;
    throw error;
  } finally {
    globalLoadingPromise = null;
  }
};

const QuillEditorWithMentions: React.FC<QuillEditorWithMentionsProps> = ({
  defaultValue = "",
  value,
  setValue,
  placeholder = "",
  readOnly = false,
  customClass = "",
  taskId,
  mentionedUsers,
}) => {
  const navigate = useNavigate();
  const quillRef = useRef<ReactQuill>(null);
  const mentionListRef = useRef<HTMLDivElement>(null);
  const mentionedUsersRef = useRef<Set<string>>(new Set());

  // Ref to track if this component instance has loaded users
  const hasLoadedUsersRef = useRef(false);

  // State management
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState<MentionUser[]>([]);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(0);
  const [mentionPosition, setMentionPosition] = useState({ top: 0, left: 0 });
  const [mentionStartIndex, setMentionStartIndex] = useState(-1);
  const [searchQuery, setSearchQuery] = useState("");
  const [myUserData, setMyUserData] = useState<MentionUser[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [isConverting, setIsConverting] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);
  const { user } = useAuth()
  const dispatch = useDispatch<AppDispatch>();
  const { getDirectChatIdUsingUserIds } = useMessages(null);

  // Memoized modules and formats
  const modules = React.useMemo(() => ({
    toolbar: [
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link"],
      ["clean"],
    ],
    clipboard: {
      matchVisual: false,
    },
  }), []);

  const formats = React.useMemo(() => [
    "bold", "italic", "underline", "strike", "list", "bullet", "link", "mention"
  ], []);

  // Fetch chat ID
  const fetchChatId = useCallback(async (recipientId: string) => {
    try {
      const response = await getDirectChatIdUsingUserIds({
        chatCreatorId: user?._id,
        chatRecipientId: recipientId,
        businessId: user?.businessId,
      });
      return response.id;
    } catch (error) {
      console.error("Failed to get chat ID:", error);
      return null;
    }
  }, [getDirectChatIdUsingUserIds, user]);

  // Create mention click handler
  const mentionClickHandler = useCallback(
    createMentionClickHandler(
      user._id,
      fetchChatId,
      navigate
    ),
    [user._id, fetchChatId, navigate]
  );

  // Attach click handlers to mentions
  const attachClickHandlers = useCallback(() => {
    if (!quillRef.current) return;
    const editor = quillRef.current.getEditor();
    attachMentionClickHandlers(editor.root, mentionClickHandler);
  }, [mentionClickHandler]);

  // Initialize editor with existing content
  useEffect(() => {
    if (!hasInitialized && value && quillRef.current) {
      const editor = quillRef.current.getEditor();
      initializeEditorContent(
        editor,
        value,
        preprocessMentionHTML,
        convertMentionsToStyled,
        attachClickHandlers
      );
      setHasInitialized(true);
    }
  }, [value, hasInitialized, attachClickHandlers]);
  // Load users on mount
  useEffect(() => {
    const loadUsers = async () => {
      if (hasLoadedUsersRef.current) {
        return;
      }

      setIsLoadingUsers(true);

      try {
        const users = await getCachedUsers();
        setMyUserData(users);
        hasLoadedUsersRef.current = true;
      } catch (error) {
        console.error("Error loading users:", error);
        // Optionally set empty array or show error state
        setMyUserData([]);
      } finally {
        setIsLoadingUsers(false);
      }
    };

    loadUsers();
  }, []);

  // Handle clicks outside mention list
  useEffect(() => {
    const handleClickOutside = createOutsideClickHandler(
      mentionListRef,
      () => setShowSuggestions(false)
    );

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Apply mention styles and attach click handlers
  useEffect(() => {
    if (quillRef.current && hasInitialized) {
      const editor = quillRef.current.getEditor();
      applyMentionStylesAndHandlers(editor.root, attachClickHandlers);
    }
  }, [value, hasInitialized, attachClickHandlers]);

  // Editor change handler
  const handleEditorChange = useCallback((
    content: string,
    delta: any,
    source: any,
    editor: any
  ) => {
    const { shouldProcessMentions, selection } = handleEditorContentChange(
      content,
      source,
      editor,
      isConverting,
      hasInitialized,
      setValue,
      attachClickHandlers
    );

    if (shouldProcessMentions && selection) {
      const cursorPos = selection.index;
      const fullText = editor.getText();
      const mentionStartPos = findMentionBoundaries(fullText, cursorPos);

      const { shouldShow, searchText } = shouldShowMentionSuggestions(
        fullText,
        cursorPos,
        mentionStartPos
      );

      if (shouldShow) {
        setSearchQuery(searchText);
        setMentionStartIndex(mentionStartPos);

        const filtered = filterUsersByQuery(myUserData, searchText);
        setFilteredUsers(filtered);
        setSelectedSuggestionIndex(0);

        const cursorBounds = editor.getBounds(cursorPos);
        const editorBounds = quillRef.current?.getEditor().root.getBoundingClientRect();
        const position = calculateMentionPosition(cursorBounds, editorBounds);
        setMentionPosition(position);

        setShowSuggestions(true);
        return;
      }

      setShowSuggestions(false);
    }
  }, [isConverting, hasInitialized, setValue, attachClickHandlers, myUserData]);

  // Insert mention
  const insertMention = useCallback((user: MentionUser) => {
    if (!quillRef.current) return;

    const editor = quillRef.current.getEditor();
    processMentionInsertion(
      editor,
      mentionStartIndex,
      searchQuery,
      user,
      setValue,
      attachClickHandlers,
      setIsConverting,
      (mentionedUser) => {
        mentionedUsersRef.current.add(mentionedUser.userId);
        if (mentionedUsers) {
          mentionedUsers(Array.from(mentionedUsersRef.current).map((uid) => {
            return myUserData.find((u) => u.userId === uid)!;
          }));
        }
      } // Send notification when mention is inserted
    );

    setShowSuggestions(false);
  }, [mentionStartIndex, searchQuery, setValue, attachClickHandlers]);

  // Keyboard handler
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!showSuggestions) return;

    const handled = handleMentionKeyboardNavigation(
      e.key,
      filteredUsers,
      selectedSuggestionIndex,
      setSelectedSuggestionIndex,
      insertMention,
      () => setShowSuggestions(false)
    );

    if (handled) {
      e.preventDefault();
    }
  }, [showSuggestions, filteredUsers, selectedSuggestionIndex, insertMention]);

  const handleQuillKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!showSuggestions) return;

      const handled = handleMentionKeyboardNavigation(
        event.key,
        filteredUsers,
        selectedSuggestionIndex,
        setSelectedSuggestionIndex,
        insertMention,
        () => setShowSuggestions(false)
      );

      if (handled) {
        event.preventDefault();  
        event.stopPropagation();
      }
    },
    [showSuggestions, filteredUsers, selectedSuggestionIndex, insertMention]
  );

  useEffect(() => {
    if (!quillRef.current) return;

    const editor = quillRef.current.getEditor();
    const root = editor.root as HTMLElement;

    // use capture phase to intercept before Quill
    root.addEventListener("keydown", handleQuillKeyDown, true);

    return () => {
      root.removeEventListener("keydown", handleQuillKeyDown, true);
    };
  }, [handleQuillKeyDown]);


  useEffect(() => {
    if (!showSuggestions) return;

    const container = mentionListRef.current;
    if (!container) return;

    const activeItem = container.querySelector(".mention-item.active") as HTMLElement | null;

    if (activeItem) {
      activeItem.scrollIntoView({
        block: "nearest",
      });
    }
  }, [selectedSuggestionIndex, showSuggestions]);

  return (
    <div className="quill-mention-wrapper">
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={hasInitialized ? value : ""}
        onChange={handleEditorChange}
        placeholder={placeholder}
        modules={modules}
        formats={formats}
        readOnly={readOnly}
        className={`${customClass} quill-mention-editor`}
      />

      {showSuggestions && (
        <div
          ref={mentionListRef}
          className="mention-list-container"
          style={{
            position: "relative",
            bottom: "auto",
            zIndex: 1000,
          }}
        >
          <div className="mention-list">
            {isLoadingUsers ? (
              <div className="mention-item">Loading users...</div>
            ) : filteredUsers.length > 0 ? (
              filteredUsers.map((user, index) => (
                <div
                  key={user.userId}
                  className={`mention-item ${index === selectedSuggestionIndex ? "active" : ""}`}
                  onClick={() => insertMention(user)}
                >
                  <div className="mention-avatar">
                    {user.profilePicUrl ? (
                      <img fetchPriority="high" decoding="async"src={user.profilePicUrl} alt={user.name} />
                    ) : (
                      <div className="mention-avatar-initial">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div className="mention-details">
                    <div className="mention-name">{user.name}</div>
                    {user.email && (
                      <div className="mention-email">{user.email}</div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="mention-item no-results">No users found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuillEditorWithMentions;