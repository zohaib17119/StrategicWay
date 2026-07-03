import React, { useEffect, useState } from 'react';
import { useMentions, UseMentionsConfig } from '../../hooks/useMention';
import Styles from './styles.module.scss';
import { useParams } from 'react-router';

interface MentionInputProps extends UseMentionsConfig {
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
  onTextChange?: (text: string) => void;
  onSubmit?: (text: string) => void;
  onKeyDown?: (event: React.KeyboardEvent) => void;
  disabled?: boolean;
  value?: string;
  mentionDropdownClassName?: string;
  mentionItemClassName?: string;
  selectedMentionItemClassName?: string;
  allowMentionAll?: boolean;
  setFileAttachments:React.Dispatch<React.SetStateAction<File[]>>;
  fileAttachments:any;
  editClicked:any;
  setTypingStatus:any;
  clearSignal?: number;
}

export const MentionInput: React.FC<MentionInputProps> = ({
  placeholder = "Type something here...",
  className = "",
  style = {},
  onTextChange,
  onSubmit,
  onKeyDown,
  disabled = false,
  value,
  mentionDropdownClassName = "",
  mentionItemClassName = "",
  selectedMentionItemClassName = "",
  allowMentionAll = true,
  setFileAttachments,
  fileAttachments,
  editClicked,
  setTypingStatus,
  clearSignal,
  ...mentionConfig
}) => {
  const {
    messageText,
    showMentionSuggestions,
    filteredUsers,
    selectedSuggestionIndex,
    mentionPosition,
    isLoadingUsers,
    messageInputRef,
    mentionListRef,
    handleContentEditableClick,
    handleMessageTextChange,
    handleKeyDown: mentionHandleKeyDown,
    insertMention,
    updateMessageHtml,
  } = useMentions({ ...mentionConfig, allowMentionAll });

  // Track the last external value to prevent unnecessary updates
  const lastExternalValue = React.useRef(value);
  const isInternalUpdate = React.useRef(false);
  const itemRefs = React.useRef([]);
  const params = useParams()
  // Auto-resize function for contentEditable div
  const autoResize = React.useCallback(() => {
    if (messageInputRef.current) {
      const element = messageInputRef.current;

      // Reset height to get accurate scrollHeight
      element.style.height = '40px';

      // Calculate new height based on content
      const scrollHeight = element.scrollHeight;
      const maxHeight = 100; // Maximum height in pixels
      const minHeight = 40; // Minimum height in pixels

      // Set height to content height, but within min/max bounds
      const newHeight = Math.min(Math.max(scrollHeight, minHeight), maxHeight);
      element.style.height = `${newHeight}px`;

      // Show scrollbar if content exceeds max height
      element.style.overflowY = scrollHeight > maxHeight ? 'auto' : 'hidden';
    }
    messageInputRef?.current?.focus()
  }, [messageInputRef]);
  useEffect(() => {
    messageInputRef?.current?.focus()
    setTimeout(() => {
      messageInputRef?.current?.focus()
    }, 1000);
  }, [params,editClicked])

  
  React.useEffect(() => {
    if (value !== undefined && value !== lastExternalValue.current && !isInternalUpdate.current) {
      lastExternalValue.current = value;
      updateMessageHtml(value);
      // Auto-resize after content update
      setTimeout(() => {
        autoResize();
        handlePlaceholder();
      }, 0);
    }
  }, [value, updateMessageHtml, autoResize]);

  React.useEffect(() => {
    if (clearSignal === undefined) return;
    isInternalUpdate.current = true;
    lastExternalValue.current = '';
    updateMessageHtml('');
    if (messageInputRef.current) {
      messageInputRef.current.innerHTML = '';
      messageInputRef.current.textContent = '';
      messageInputRef.current.classList.add('empty');
      messageInputRef.current.style.height = '40px';
      messageInputRef.current.style.overflowY = 'hidden';
    }
    stopTyping();
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    setTimeout(() => {
      isInternalUpdate.current = false;
    }, 0);
  }, [clearSignal, updateMessageHtml, messageInputRef]);

  // Notify parent of text changes - debounced to prevent rapid updates
  React.useEffect(() => {
    if (onTextChange && messageText !== lastExternalValue.current) {
      isInternalUpdate.current = true;
      onTextChange(messageText);
      lastExternalValue.current = messageText;
      // Reset flag after update completes
      const timeoutId = setTimeout(() => {
        isInternalUpdate.current = false;
      }, 0);
      return () => clearTimeout(timeoutId);
    }
  }, [messageText, onTextChange]);

  const handleKeyDownWrapper = (event: React.KeyboardEvent) => {
    // Handle mention functionality first
    mentionHandleKeyDown(event);

    // If event wasn't handled by mentions, pass to parent
    if (!event.defaultPrevented && onKeyDown) {
      onKeyDown(event);
    }

    // Handle submit on Enter (if not handled by mentions)
    if (!event.defaultPrevented && event.key === 'Enter' && !event.shiftKey && onSubmit) {
      event.preventDefault();
      onSubmit(messageText);
    }
  };

  const handleInputChange = (e: React.FormEvent<HTMLDivElement>) => {
    handleMessageTextChange(e);
    // Auto-resize after input change
    setTimeout(autoResize, 0);
    // Handle placeholder visibility
    handlePlaceholder();
    const isEmpty = messageInputRef.current?.textContent?.trim() === '';
    if (isEmpty) {
      stopTyping();
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    } else {
      bumpTyping(1200); // 1.2 sec (adjust 1000-1500)
    }
  };
const handlePaste = (e) => {
    const items = e.clipboardData.items;

    for (const item of items) {
      // Agar clipboard me image ho
      if (item.type.startsWith("image/")) {
        e.preventDefault();

        const file = item.getAsFile(); // 📌 Image as File (Blob)
        const fileWithName = new File([file], `pasted-image-${Date.now()}.png`, {
          type: file.type,
        });
        // ✅ Attachments array me add karo
        setFileAttachments((prev) => [...prev, fileWithName]);
      }
    }
  };

  // Handle placeholder visibility based on content
  const handlePlaceholder = React.useCallback(() => {
    if (messageInputRef.current) {
      const element = messageInputRef.current;
      const isEmpty = element.textContent?.trim() === '' || element.innerHTML === '';

      if (isEmpty) {
        element.classList.add('empty');
        if (element.innerHTML !== '') {
          element.innerHTML = '';
        }
      } else {
        element.classList.remove('empty');
      }
    }
  }, []);


  // Handle focus events
  // new typing indicator code
  // typing indicator refs
const typingTimeoutRef = React.useRef(null);
const isTypingRef = React.useRef(false);

const startTyping = React.useCallback(() => {
  if (!isTypingRef.current) {
    isTypingRef.current = true;
    // ✅ yahan socket / parent callback
    // socket.emit("typing", { roomId: params.id, isTyping: true });
    setTypingStatus(true)
  }
}, [setTypingStatus]);

const stopTyping = React.useCallback(() => {
  if (isTypingRef.current) {
    isTypingRef.current = false;
    // ✅ yahan socket / parent callback
    // socket.emit("typing", { roomId: params.id, isTyping: false });
    setTypingStatus(false)
  }
}, [setTypingStatus]);

const bumpTyping = React.useCallback((delay = 1200) => {
  startTyping();
  if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

  typingTimeoutRef.current = setTimeout(() => {
    stopTyping();
  }, delay);
}, [startTyping, stopTyping]);

const stopTypingRef = React.useRef(stopTyping);
React.useEffect(() => {
  stopTypingRef.current = stopTyping;
}, [stopTyping]);

React.useEffect(() => {
  return () => {
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    stopTypingRef.current();
  };
}, []);

React.useEffect(() => {
  const handleVisibilityChange = () => {
    if (document.visibilityState === "hidden") {
      stopTyping();
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    }
  };
  const handleWindowBlur = () => {
    stopTyping();
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
  };
  window.addEventListener("blur", handleWindowBlur);
  document.addEventListener("visibilitychange", handleVisibilityChange);
  return () => {
    window.removeEventListener("blur", handleWindowBlur);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  };
}, [stopTyping]);
  // new typing indicator code
  const handleFocus = () => {
    handlePlaceholder();
  };

  const handleBlur = () => {
    handlePlaceholder();
      stopTyping();
  if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
  };
   useEffect(() => {
    const activeEl = itemRefs.current[selectedSuggestionIndex];
    if (activeEl) {
      activeEl.scrollIntoView({
        behavior: "smooth",
        block: "nearest", // keeps minimal scroll movement
      });
    }
  }, [selectedSuggestionIndex]);

  return (
    <div className={`${className} ${Styles.mentionInputWrapper}`}>
      <div
        ref={messageInputRef}
        contentEditable={!disabled}
        onInput={handleInputChange}
        onKeyDown={handleKeyDownWrapper}
        onClick={handleContentEditableClick}
        onPaste={handlePaste}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={`${Styles.mentionTextarea}`}
        data-placeholder={placeholder}
        suppressContentEditableWarning={true}
        style={{
          minHeight: '40px',
          maxHeight: '100px',
          overflowY: 'hidden',
          ...style
        }}
      />

      {showMentionSuggestions && (

        <div
          ref={mentionListRef}
          className={`${Styles.mentionDropdown} ${mentionDropdownClassName}`}
        >
          {isLoadingUsers ? (
            <div className={`${Styles.mentionItem} ${mentionItemClassName}`}>Loading users...</div>
          ) : filteredUsers.length > 0 ? (
            filteredUsers.map((user, index) => (
              <div
              ref={(el) => (itemRefs.current[index] = el)}
                key={user.userId}
                className={`${Styles.mentionItem} ${mentionItemClassName}
                 ${index == selectedSuggestionIndex ? `${Styles.mentionItemActive} ${selectedMentionItemClassName}` : ""
                  }`}
                onClick={() => {
                  insertMention(user)
                }}
              >
                <div className={Styles.mentionAvatar}>
                  {user.profilePic ? (
                    <img fetchPriority="high" decoding="async" src={user.profilePic} alt={user.name} />
                  ) : (
                    <div className={Styles.mentionAvatarInitial}>
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <div className={Styles.mentionDetails}>
                  <div className={Styles.mentionName}>{user.name}</div>
                  {user.email && (
                    <div className={Styles.mentionEmail}>{user.email}</div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className={`${Styles.mentionItem} ${Styles.noResults} ${mentionItemClassName}`}>
              No users found
            </div>
          )}
        </div>
      )}
    
    </div>
  );
};
