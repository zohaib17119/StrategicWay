import React, { useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMessages } from 'src/hooks/form/useMessages';
import Styles from "../TaskOffCanvas/EditCanvas/styles.module.scss";
import { useAuth } from 'src/hooks/useAuth';

interface MentionClickHandlerProps {
  comment?: string;
  isActive: boolean;
  dependencies?: any[];
  delay?: number;
  className?: string;
}

const MentionClickHandler: React.FC<MentionClickHandlerProps> = ({
  comment = '',
  isActive,
  dependencies = [],
  delay = 100,
  className = Styles.commentBoxScroll
}) => {
  const navigate = useNavigate();
    const { permission, user } = useAuth();
  const { getDirectChatIdUsingUserIds } = useMessages(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const fetchChatId = useCallback(async (recipientId: string): Promise<string | undefined> => {
    try {
      const getDirectChatUserId = await getDirectChatIdUsingUserIds({
        chatCreatorId: user?._id,
        chatRecipientId: recipientId,
        businessId: user?.businessId,
      });
      return getDirectChatUserId.id;
    } catch (error) {
      console.error("Failed to get chat ID:", error);
      return undefined;
    }
  }, [getDirectChatIdUsingUserIds, user?._id, user?.businessId]);

  const handleMentionClick = useCallback(async (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    
    const mentionElement = e.currentTarget as HTMLElement;
    const userId = mentionElement.getAttribute('data-user-id');
    
    if (userId && userId !== user?._id) {
      try {
        const directChatId = await fetchChatId(userId);
        if (directChatId) {
          navigate(`/messages/direct/${directChatId}`);
        }
      } catch (error) {
        console.error('Error navigating to chat:', error);
      }
    }
  }, [fetchChatId, navigate, user?._id]);

  const attachMentionClickHandlers = useCallback((): void => {
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      if (!containerRef.current) return;

      // Find mentions within this component's container only
      const mentions = containerRef.current.querySelectorAll('.mention-tag');
      
      mentions.forEach((mention: Element) => {
        const mentionElement = mention as HTMLElement;
        
        // Remove existing listeners to prevent duplicates
        mentionElement.removeEventListener('click', handleMentionClick);
        
        // Add new listener
        mentionElement.addEventListener('click', handleMentionClick);
      });
    }, delay);
  }, [handleMentionClick, delay]);

  const cleanupHandlers = useCallback((): void => {
    if (!containerRef.current) return;

    const mentions = containerRef.current.querySelectorAll('.mention-tag');
    mentions.forEach((mention: Element) => {
      const mentionElement = mention as HTMLElement;
      mentionElement.removeEventListener('click', handleMentionClick);
    });

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, [handleMentionClick]);

  useEffect(() => {
    if (isActive && comment) {
      attachMentionClickHandlers();
    } else {
      cleanupHandlers();
    }

    // Cleanup on unmount
    return cleanupHandlers;
  }, [isActive, comment, attachMentionClickHandlers, cleanupHandlers, ...dependencies]);

  // Don't render anything if there's no comment
  if (!comment) {
    return null;
  }

  return (
    <div 
      ref={containerRef}
      className={className}
      dangerouslySetInnerHTML={{ __html: comment }}
    />
  );
};

export default MentionClickHandler;