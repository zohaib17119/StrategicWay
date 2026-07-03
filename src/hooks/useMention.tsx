import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserProfilesDirect } from 'src/utils/createUserObj';
import { useMessages } from 'src/hooks/form/useMessages';

export interface MentionUser {
  userId: string;
  name: string;
  email: string;
  chatId: string;
  profilePic: string;
}

export interface MentionPosition {
  top: number;
  left: number;
}

export interface UseMentionsConfig {
  currentUserId?: string;
  userId?: string;
  businessId?: string;
  onNavigateToChat?: (chatId: string) => void;
  autoResize?: boolean;
  maxHeight?: number;
  minHeight?: number;
  allowMentionAll?: boolean;
}

export interface MentionHookReturn {
  messageText: string;
  showMentionSuggestions: boolean;
  filteredUsers: MentionUser[];
  selectedSuggestionIndex: number;
  mentionPosition: MentionPosition;
  isLoadingUsers: boolean;
  messageInputRef: React.RefObject<HTMLDivElement>;
  mentionListRef: React.RefObject<HTMLDivElement>;
  handleContentEditableClick: (e: React.MouseEvent<HTMLDivElement>) => void;
  handleMessageTextChange: (e: React.FormEvent<HTMLDivElement>) => void;
  handleKeyDown: (event: React.KeyboardEvent) => void;
  insertMention: (user: MentionUser) => void;
  setMessageText: (text: string) => void;
  convertFromStoredFormat: (text: string) => string;
  convertToStoredFormat: (text: string) => string;
  rebuildHtmlWithMentions: (text: string, users?: MentionUser[]) => string;
  clearMessage: () => void;
  updateMessageHtml: (newText: string) => void;
  processTextWithMentions: (text: string) => JSX.Element[];
  extractMentionedUserIds: (text: string, excludeUserId?: string) => string[];
}

const ALL_MENTION_ID = 'ALL';
const ALL_MENTION_NAME = 'all';

const withAllSynthetic = (list: MentionUser[]): MentionUser[] => {
  const hasAll = list.some(u => u.userId === ALL_MENTION_ID);
  if (hasAll) return list;
  return [
    { userId: ALL_MENTION_ID, name: ALL_MENTION_NAME, email: 'Mention everyone', chatId: '', profilePic: '' },
    ...list,
  ];
};

let usersCache: MentionUser[] = [];
let isLoadingCache = false;
let cachePromise: Promise<MentionUser[]> | null = null;

const getUsersWithCache = async (includeAll: boolean = true): Promise<MentionUser[]> => {
  if (usersCache.length > 0) {
    return includeAll ? usersCache : usersCache.filter(u => u.userId !== ALL_MENTION_ID);
  }
  if (cachePromise) {
    const cached = await cachePromise;
    return includeAll ? cached : cached.filter(u => u.userId !== ALL_MENTION_ID);
  }

  isLoadingCache = true;
  cachePromise = (async () => {
    try {
      const response = await getUserProfilesDirect();
      const businessUsers =
        response?.data?.result?.map((user: any) => ({
          userId: user._id,
          name: `${user.firstName} ${user.lastName}`.trim(),
          email: user.email || '',
          chatId: user._id,
          profilePic: user.profilePicUrl || '',
        })) || [];

      usersCache = withAllSynthetic(businessUsers);
      return usersCache;
    } catch (error) {
      cachePromise = null;
      throw error;
    } finally {
      isLoadingCache = false;
    }
  })();

  const cached = await cachePromise;
  return includeAll ? cached : cached.filter(u => u.userId !== ALL_MENTION_ID);
};

export const useMentions = (config: UseMentionsConfig = {}): MentionHookReturn => {
  const {
    currentUserId = '',
    businessId = '',
    onNavigateToChat,
    autoResize = true,
    maxHeight = 100,
    minHeight = 40,
    allowMentionAll = true
  } = config;

  const [messageText, setMessageText] = useState('');
  const [showMentionSuggestions, setShowMentionSuggestions] = useState(false);
  const [filteredUsers, setFilteredUsers] = useState<MentionUser[]>([]);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(0);
  const [mentionPosition, setMentionPosition] = useState<MentionPosition>({ top: 0, left: 0 });
  const [mentionStartIndex, setMentionStartIndex] = useState(-1);
  const [searchQuery, setSearchQuery] = useState('');
  const [myUserData, setMyUserData] = useState<MentionUser[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);

  const messageInputRef = useRef<HTMLDivElement>(null);
  const mentionListRef = useRef<HTMLDivElement>(null);
  const isUpdatingHtml = useRef(false);

  const navigate = useNavigate();
  const { getDirectChatIdUsingUserIds } = useMessages(null);

  useEffect(() => {
  const loadUsers = async () => {
    setIsLoadingUsers(true);
    try {
      const users = await getUsersWithCache(allowMentionAll);
      setMyUserData(users);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setIsLoadingUsers(false);
    }
  };
  loadUsers();
}, [allowMentionAll]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mentionListRef.current && 
        !mentionListRef.current.contains(event.target as Node) &&
        messageInputRef.current && 
        !messageInputRef.current.contains(event.target as Node)
      ) {
        messageInputRef?.current?.focus();
        setShowMentionSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const convertFromStoredFormat = useCallback((text: string) => {
    if (!text) return '';
    const restoredAll = text.replace(/\[@all\|ALL\]/gi, '@all');
    return restoredAll.replace(/\[?@([^|]+)\|([^\]]+)\]?/g, '@$1');
  }, []);

  const convertToStoredFormat = useCallback((text: string) => {
    if (!text) return '';

    let storedText = text.replace(/(?<!\[)@all(?!\|[^\]]+\])\b/gi, '[@all|ALL]');

    myUserData
      .filter(u => u.userId !== ALL_MENTION_ID)
      .forEach(user => {
        const regex = new RegExp(
          `(?<!\\[)@${user.name.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}(?!\\|[^\\]]+\\])\\b`,
          'gi'
        );
        storedText = storedText.replace(regex, `[@${user.name}|${user.userId}]`);
      });

    return storedText;
  }, [myUserData]);

  const rebuildHtmlWithMentions = useCallback((text: string, users: MentionUser[] = myUserData) => {
    let html = text.replace(/</g, '&lt;').replace(/>/g, '&gt;');

    html = html.replace(/\[@all\|ALL\]/gi, `<span contenteditable="false" class="mention-tag mention-all" data-user-id="${ALL_MENTION_ID}" data-is-all="true">@all</span>`);
    html = html.replace(/\[?@([^|]+)\|([^\]]+)\]?/g, (m, name, userId) => {
      if (String(userId).toUpperCase() === ALL_MENTION_ID) {
        return `<span contenteditable="false" class="mention-tag mention-all" data-user-id="${ALL_MENTION_ID}" data-is-all="true">@all</span>`;
      }
      return `<span contenteditable="false" class="mention-tag" data-user-id="${userId}" data-is-all="false">@${name}</span>`;
    });

    html = html.replace(
      /(?<!contenteditable="false"[^>]*>)(?<!\[)@all(?!<\/span>)(?!\|[^\]]+\])\b/gi,
      `<span contenteditable="false" class="mention-tag mention-all" data-user-id="${ALL_MENTION_ID}" data-is-all="true">@all</span>`
    );

    users.filter(u => u.userId !== ALL_MENTION_ID).forEach(user => {
      const regex = new RegExp(
        `(?<!contenteditable="false"[^>]*>)(?<!\\[)@${user.name.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}(?!</span>)(?!\\|[^\\]]+\\])\\b`,
        'gi'
      );
      html = html.replace(
        regex,
        `<span contenteditable="false" class="mention-tag" data-user-id="${user.userId}" data-is-all="false">@${user.name}</span>`
      );
    });

    return html;
  }, [myUserData]);

  const getCursorPosition = useCallback((element: HTMLElement, selection: Selection) => {
    let position = 0;
    if (!selection.rangeCount) return position;
    const range = selection.getRangeAt(0);
    const preCaretRange = range.cloneRange();
    preCaretRange.selectNodeContents(element);
    preCaretRange.setEnd(range.endContainer, range.endOffset);
    position = preCaretRange.toString().length;
    return position;
  }, []);

  const restoreCursorPosition = useCallback((element: HTMLElement, position: number) => {
    const range = document.createRange();
    const sel = window.getSelection();
    let charCount = 0;
    let found = false;

    const traverseNodes = (node: Node): boolean => {
      if (found) return true;
      if (node.nodeType === Node.TEXT_NODE) {
        const textLength = (node.textContent || '').length;
        if (charCount + textLength >= position) {
          const offset = Math.min(position - charCount, textLength);
          range.setStart(node, offset);
          range.collapse(true);
          found = true;
          return true;
        }
        charCount += textLength;
      } else if (node.nodeType === Node.ELEMENT_NODE && 
                 (node as HTMLElement).classList.contains('mention-tag')) {
        const textLength = ((node as HTMLElement).textContent || '').length;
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
  }, []);

  // CRITICAL FIX: Check multiple conditions to prevent @all navigation
  const handleMentionClick = useCallback(async (userId: string) => {
    // Exit early for ANY of these conditions:
    // 1. userId is falsy
    // 2. userId is 'ALL' (case-insensitive)
    // 3. userId equals currentUserId (self-mention)
    if (!userId || 
        String(userId).toUpperCase() === ALL_MENTION_ID || 
        userId === currentUserId) {
      console.log('Skipping navigation - @all or invalid user:', userId);
      return;
    }

    try {
      if (businessId && getDirectChatIdUsingUserIds) {
        const response = await getDirectChatIdUsingUserIds({
          chatCreatorId: currentUserId,
          chatRecipientId: userId,
          businessId: businessId,
        });
        if (response?.id) {
          navigate(`/messages/direct/${response.id}`);
        }
      }
    } catch (error) {
      console.error('Error navigating to chat:', error);
    }
  }, [currentUserId, businessId, getDirectChatIdUsingUserIds, navigate]);

  // CRITICAL FIX: Enhanced click handler with multiple checks
  const handleContentEditableClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    
    // Only process if it's a mention-tag
    if (!target.classList.contains('mention-tag')) {
      return;
    }

    // Check data-is-all attribute first (most reliable)
    const isAllAttribute = target.getAttribute('data-is-all');
    if (isAllAttribute === 'true') {
      console.log('Blocked @all click - data-is-all=true');
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Check if it has mention-all class
    if (target.classList.contains('mention-all')) {
      console.log('Blocked @all click - has mention-all class');
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Get userId from data attribute
    const userId = target.getAttribute('data-user-id');
    
    // Check if userId is ALL (case-insensitive)
    if (!userId || String(userId).toUpperCase() === ALL_MENTION_ID) {
      console.log('Blocked @all click - userId is ALL:', userId);
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Check text content as final safeguard
    const textContent = target.textContent?.toLowerCase();
    if (textContent === '@all') {
      console.log('Blocked @all click - text content is @all');
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // If all checks pass, navigate to user chat
    console.log('Navigating to user:', userId);
    handleMentionClick(userId);
  }, [handleMentionClick]);

  const handleMessageTextChange = useCallback((e: React.FormEvent<HTMLDivElement>) => {
    if (isUpdatingHtml.current) return;
    
    const div = messageInputRef.current;
    if (!div) return;

    const text = div.textContent || '';
    setMessageText(text);

    if (autoResize) {
      div.style.height = `${minHeight}px`;
      if (text) {
        div.style.height = Math.min(div.scrollHeight, maxHeight) + 'px';
      }
    }

    const selection = window.getSelection();
    if (!selection || !selection.focusNode) return;

    const cursorPos = getCursorPosition(div, selection);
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

      const rect = div.getBoundingClientRect();
      const parentRect = div.closest('.mention-input-wrapper')?.getBoundingClientRect();
      setMentionPosition({
        top: rect.top - (parentRect?.top || 0) - 150,
        left: rect.left - (parentRect?.left || 0),
      });
      setShowMentionSuggestions(true);
    } else {
      setShowMentionSuggestions(false);
    }
  }, [autoResize, minHeight, maxHeight, getCursorPosition, myUserData]);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (showMentionSuggestions) {
      switch (event.key) {
        case 'ArrowUp':
          setSelectedSuggestionIndex(Math.max(0, selectedSuggestionIndex - 1));
          event.preventDefault();
          return;
        case 'ArrowDown':
          setSelectedSuggestionIndex(Math.min(filteredUsers.length - 1, selectedSuggestionIndex + 1));
          event.preventDefault();
          return;
        case 'Enter':
        case 'Tab':
          if (filteredUsers[selectedSuggestionIndex]) {
            insertMention(filteredUsers[selectedSuggestionIndex]);
            event.preventDefault();
            return;
          }
          break;
        case 'Escape':
          setShowMentionSuggestions(false);
          event.preventDefault();
          return;
      }
    }
  }, [showMentionSuggestions, selectedSuggestionIndex, filteredUsers]);

  const insertMention = useCallback((user: MentionUser) => {
    if (!messageInputRef.current) return;

    const div = messageInputRef.current;
    const text = messageText;
    const mentionToken = user.userId === ALL_MENTION_ID ? '@all' : `@${user.name}`;
    const newText = `${text.substring(0, mentionStartIndex)}${mentionToken} ${text.substring(
      mentionStartIndex + searchQuery.length + 1
    )}`;
    setMessageText(newText);
    
    isUpdatingHtml.current = true;
    const htmlContent = rebuildHtmlWithMentions(newText, myUserData);
    div.innerHTML = htmlContent;
    isUpdatingHtml.current = false;
    
    setShowMentionSuggestions(false);

    setTimeout(() => {
      if (messageInputRef.current) {
        messageInputRef.current.focus();
        const cursorPos = mentionStartIndex + mentionToken.length + 1;
        restoreCursorPosition(messageInputRef.current, cursorPos + 0 + mentionToken.length);
      }
    }, 0);
  }, [messageText, mentionStartIndex, searchQuery, rebuildHtmlWithMentions, myUserData, restoreCursorPosition]);

  const clearMessage = useCallback(() => {
    setMessageText('');
    if (messageInputRef.current) {
      messageInputRef.current.innerHTML = '';
    }
    setShowMentionSuggestions(false);
  }, []);

  const updateMessageHtml = useCallback((newText: string) => {
    setMessageText(newText);
    if (messageInputRef.current) {
      isUpdatingHtml.current = true;
      const htmlContent = rebuildHtmlWithMentions(newText, myUserData);
      messageInputRef.current.innerHTML = htmlContent;
      isUpdatingHtml.current = false;
    }
  }, [rebuildHtmlWithMentions, myUserData]);

  const processTextWithMentions = useCallback((text: string): JSX.Element[] => {
    if (!text) return [];
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const mentionRegex = /\[@([^|]+)\|([^\]]+)\]/g;
    
    const parts: JSX.Element[] = [];
    let lastIndex = 0;
    let partIndex = 0;

    const allMatches: Array<{
      type: 'url' | 'mention';
      match: RegExpExecArray;
      index: number;
      length: number;
    }> = [];

    let urlMatch;
    while ((urlMatch = urlRegex.exec(text)) !== null) {
      allMatches.push({
        type: 'url',
        match: urlMatch,
        index: urlMatch.index,
        length: urlMatch[0].length
      });
    }

    let mentionMatch;
    while ((mentionMatch = mentionRegex.exec(text)) !== null) {
      allMatches.push({
        type: 'mention',
        match: mentionMatch,
        index: mentionMatch.index,
        length: mentionMatch[0].length
      });
    }

    allMatches.sort((a, b) => a.index - b.index);

    allMatches.forEach((matchData) => {
      const { type, match, index } = matchData;

      if (index > lastIndex) {
        const beforeText = text.substring(lastIndex, index);
        if (beforeText) {
          parts.push(<span key={`text-${partIndex++}`}>{beforeText}</span>);
        }
      }

      if (type === 'url') {
        parts.push(
          <a 
            key={`link-${partIndex++}`}
            href={match[0]} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="message-link"
          >
            {match[0]}
          </a>
        );
      } else if (type === 'mention') {
        const [, name, id] = match;
        const isAll = String(id).toUpperCase() === ALL_MENTION_ID;
        const className = isAll ? 'mention-tag mention-all' : 'mention-tag';
        
        parts.push(
          <span
            key={`mention-${partIndex++}`}
            className={className}
            data-is-all={isAll ? 'true' : 'false'}
            onClick={(e) => {
              if (isAll) {
                e.preventDefault();
                e.stopPropagation();
                return;
              }
              handleMentionClick(id);
            }}
            style={{ cursor: isAll ? 'default' : 'pointer' }}
          >
            @{isAll ? ALL_MENTION_NAME : name}
          </span>
        );
      }

      lastIndex = index + matchData.length;
    });

    if (lastIndex < text.length) {
      const remainingText = text.substring(lastIndex);
      if (remainingText) {
        parts.push(<span key={`text-${partIndex++}`}>{remainingText}</span>);
      }
    }

    if (parts.length === 0) {
      parts.push(<span key="original-text">{text}</span>);
    }

    return parts;
  }, [handleMentionClick]);
  
  const extractMentionedUserIds = useCallback((text: string, excludeUserId?: string): string[] => {
    const mentionRegex = /\[@([^|]+)\|([^\]]+)\]/g;
    const mentioned = new Set<string>();
    let match: RegExpExecArray | null;

    while ((match = mentionRegex.exec(text)) !== null) {
      const id = match[2];
      if (String(id).toUpperCase() === ALL_MENTION_ID) {
        // @all expands to all users except the excluded one
        myUserData
          .filter(u => u.userId !== ALL_MENTION_ID)
          .forEach(u => {
            if (!excludeUserId || u.userId !== excludeUserId) {
              mentioned.add(u.userId);
            }
          });
      } else {
        if (!excludeUserId || id !== excludeUserId) {
          mentioned.add(id);
        }
      }
    }
    return Array.from(mentioned);
  }, [myUserData]);

  return {
    // State
    messageText,
    showMentionSuggestions,
    filteredUsers,
    selectedSuggestionIndex,
    mentionPosition,
    isLoadingUsers,
    
    // Refs
    messageInputRef,
    mentionListRef,
    
    // Handlers
    handleContentEditableClick,
    handleMessageTextChange,
    handleKeyDown,
    insertMention,
    setMessageText,
    
    // Utility functions
    convertFromStoredFormat,
    convertToStoredFormat,
    rebuildHtmlWithMentions,
    clearMessage,
    updateMessageHtml,
    processTextWithMentions,
    extractMentionedUserIds,
  };
};