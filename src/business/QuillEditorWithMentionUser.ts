// utils/mentionHandlers.ts
import { convertMentionsToStyled } from "src/utils/createUserObj";
import { MentionUser } from "src/types/mentionUser";
import { SendMessageToUsers } from "src/types/notification";
import { getUserProfilesDirect } from "src/utils/createUserObj";

/**
 * Utility function to create mention click handler
 * Purpose: Generate click handler for mention elements to enable navigation only (no notification)
 */
export const createMentionClickHandler = (
  currentUserId: string,
  fetchChatId: (userId: string) => Promise<string | null>,
  navigate: (path: string) => void
) => {
  return async (mentionElement: HTMLElement) => {
    const userId = mentionElement.getAttribute('data-user-id');
    
    if (userId && userId !== currentUserId) {
      try {
        const directChatId = await fetchChatId(userId);
        if (directChatId) {
          navigate(`/messages/direct/${directChatId}`);
        }
      } catch (error) {
        console.error('Error navigating to chat:', error);
      }
    }
  };
};

/**
 * Utility function to attach click handlers to mentions
 * Purpose: Add click event listeners to all mention elements in the editor
 */
export const attachMentionClickHandlers = (
  editorRoot: HTMLElement,
  clickHandler: (element: HTMLElement) => Promise<void>
): void => {
  const mentions = editorRoot.querySelectorAll('.mention-tag');
  
  mentions.forEach((mention: Element) => {
    const mentionElement = mention as HTMLElement;
    
    // Remove existing listeners to prevent duplicates
    mentionElement.onclick = null;
    
    // Add new listener
    mentionElement.onclick = async (e) => {
      e.preventDefault();
      e.stopPropagation();
      await clickHandler(mentionElement);
    };
  });
};

/**
 * Utility function to handle editor content changes
 * Purpose: Process editor changes and manage mention functionality state
 */
export const handleEditorContentChange = (
  content: string,
  source: string,
  editor: any,
  isConverting: boolean,
  hasInitialized: boolean,
  setValue: (value: string) => void,
  attachClickHandlers: () => void
): { shouldProcessMentions: boolean; selection: any } => {
  if (isConverting) {
    return { shouldProcessMentions: false, selection: null };
  }

  if (source === "user" || hasInitialized) {
    setValue(content);
  }

  // Attach click handlers after content changes
  setTimeout(attachClickHandlers, 50);

  if (source === "user") {
    const selection = editor.getSelection();
    return { shouldProcessMentions: true, selection };
  }

  return { shouldProcessMentions: false, selection: null };
};

/**
 * Utility function to apply mention styles and handlers
 * Purpose: Apply visual styling and interactive functionality to mentions
 */
export const applyMentionStylesAndHandlers = (
  editorRoot: HTMLElement,
  attachClickHandlers: () => void
): void => {
  setTimeout(() => {
    convertMentionsToStyled(editorRoot);
    attachClickHandlers();
  }, 100);
};

/**
 * Utility function to create outside click handler
 * Purpose: Handle clicks outside mention suggestions to close the dropdown
 */
export const createOutsideClickHandler = (
  mentionListRef: React.RefObject<HTMLDivElement>,
  closeSuggestions: () => void
) => {
  return (e: MouseEvent) => {
    if (mentionListRef.current && !mentionListRef.current.contains(e.target as Node)) {
      closeSuggestions();
    }
  };
};



/**
 * Utility function to preprocess mention HTML content
 * Purpose: Clean up and format mention tags in HTML content before rendering
 */
export const preprocessMentionHTML = (html: string): string => {
  const temp = document.createElement('div');
  temp.innerHTML = html;

  return temp.innerHTML;
};

/**
 * Utility function to create mention notification data
 * Purpose: Generate notification payload for mentioned users
 */
export const createMentionNotificationData = (
  mentionedUser: any,
  currentUser: any,
  taskId: string,
  actionMessage?: string
): SendMessageToUsers => {
  const getNotificationMessage = () => {
    switch(actionMessage) {
      case 'task and comment':
        return `${currentUser} mentioned you in a task and comment`;
      case 'comment':
        return `${currentUser} mentioned you in a comment`;
      case 'task':
      default:
        return `${currentUser} mentioned you in a task`;
    }
  };

  return {
    isInApp: true,
    isPush: true,
    userIds: mentionedUser,
    type: "notification",
    notificationMessage: getNotificationMessage(),
    title: `you have been mentioned`,
    icon: "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/stretegicLogo.png",
    body: getNotificationMessage(),
    sound: "sound",
    isSilent: false,
    click_action: "",
    notificationType: 'TASK',
    button_action: {
      url: `/tasks?id=${taskId}&preview=true`,
      buttonText: "View Task",
    },
    inAppRedirect: `/tasks?id=${taskId}&preview=true`,
    inAppIcon: "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/stretegicLogo.png"
  };
};

/**
 * Utility function to find mention boundaries in text
 * Purpose: Locate the start position of @ mentions for suggestion positioning
 */
export const findMentionBoundaries = (text: string, cursorPos: number): number => {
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
  
  return mentionStart;
};

/**
 * Utility function to filter users based on search query
 * Purpose: Filter user list based on mention search input
 */
export const filterUsersByQuery = (users: MentionUser[], query: string): MentionUser[] => {
  return users.filter((user) =>
    user.name.toLowerCase().includes(query.toLowerCase())
  );
};

/**
 * Utility function to calculate mention suggestion position
 * Purpose: Calculate dropdown position for mention suggestions
 */
export const calculateMentionPosition = (
  cursorBounds: any,
  editorBounds: DOMRect | undefined
): { top: number; left: number } => {
  if (!editorBounds) {
    return { top: 0, left: 0 };
  }
  
  return {
    top: cursorBounds.bottom + window.scrollY + 5,
    left: cursorBounds.left + window.scrollX,
  };
};

/**
 * Utility function to fetch and format user data
 * Purpose: Retrieve user profiles and format them for mention functionality
 */
export const fetchAndFormatUsers = async (): Promise<MentionUser[]> => {
  try {
    const response = await getUserProfilesDirect();
    return response?.data?.result?.map((user) => ({
      userId: user?._id,
      name: `${user.firstName} ${user.lastName}`.trim(),
      email: user?.email || '',
      chatId: user._id,
      profilePicUrl: user?.profilePicUrl || '',
    })) || [];
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
};

/**
 * Utility function to handle keyboard navigation in mention suggestions
 * Purpose: Manage keyboard interactions for mention dropdown navigation
 */
export const handleMentionKeyboardNavigation = (
  key: string,
  filteredUsers: MentionUser[],
  selectedIndex: number,
  setSelectedIndex: (index: number) => void,
  insertMention: (user: MentionUser) => void,
  closeSuggestions: () => void
): boolean => {
  switch (key) {
    case "ArrowUp":
      setSelectedIndex(Math.max(0, selectedIndex - 1));
      return true;
    case "ArrowDown":
      setSelectedIndex(Math.min(filteredUsers.length - 1, selectedIndex + 1));
      return true;
    case "Enter":
    case "Tab":
      if (filteredUsers[selectedIndex]) {
        insertMention(filteredUsers[selectedIndex]);
      }
      return true;
    case "Escape":
      closeSuggestions();
      return true;
    default:
      return false;
  }
};

/**
 * Utility function to initialize editor with existing content
 * Purpose: Setup editor with pre-existing mention content and apply proper formatting
 */
export const initializeEditorContent = (
  editor: any,
  value: string,
  preprocessHTML: (html: string) => string,
  convertMentionsToStyled: (root: HTMLElement) => void,
  attachClickHandlers: () => void
): void => {
  editor.setText('');
  
  if (value.includes('mention-tag')) {
    try {
      const processedHTML = preprocessHTML(value);
      editor.root.innerHTML = processedHTML;
      
      setTimeout(() => {
        convertMentionsToStyled(editor.root);
        attachClickHandlers();
      }, 50);
    } catch (error) {
      console.error('Error initializing mentions:', error);
      editor.root.innerHTML = value;
    }
  } else {
    editor.setText(value);
  }
};

/**
 * Utility function to process mention insertion
 * Purpose: Handle the insertion of mention into editor content and send notification
 */
export const processMentionInsertion = (
  editor: any,
  mentionStartIndex: number,
  searchQuery: string,
  user: MentionUser,
  setValue: (value: string) => void,
  attachClickHandlers: () => void,
  setIsConverting: (converting: boolean) => void,
  sendNotification: (user: MentionUser) => void
): void => {
  setIsConverting(true);

  editor.deleteText(mentionStartIndex, searchQuery.length + 1);
  editor.insertEmbed(mentionStartIndex, "mention", {
    userId: user.userId,
    name: user.name,
  });
  editor.insertText(mentionStartIndex + 1, " ");

  sendNotification(user);

  requestAnimationFrame(() => {
    editor.setSelection(mentionStartIndex + 2, 0);
    
    convertMentionsToStyled(editor.root);
    attachClickHandlers();
    
    setIsConverting(false);
    setValue(editor.root.innerHTML);
  });
};

/**
 * Utility function to check if mention should show suggestions
 * Purpose: Determine if mention suggestions should be displayed based on text analysis
 */
export const shouldShowMentionSuggestions = (
  text: string,
  cursorPos: number,
  mentionStartPos: number
): { shouldShow: boolean; searchText: string } => {
  if (mentionStartPos === -1) {
    return { shouldShow: false, searchText: "" };
  }

  const textAfterAt = text.substring(mentionStartPos + 1, cursorPos);
  
  if (textAfterAt.length >= 0 && !textAfterAt.includes(' ') && !textAfterAt.includes('\n')) {
    return { shouldShow: true, searchText: textAfterAt };
  }

  return { shouldShow: false, searchText: "" };
};


