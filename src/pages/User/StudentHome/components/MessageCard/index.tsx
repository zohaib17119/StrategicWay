import React from 'react';
import Styles from './styles.module.scss';
import { useAuth } from 'src/hooks/useAuth';
import { useMemo } from 'react';
import { FileStorage } from 'src/Services/FileStorage.service';
import RenderAvatar from 'src/components/common/RenderAvatar';
import moment from 'moment';
import { parseMentionsLastMsg } from 'src/utils/trimmer';
import { useAppSelector } from 'src/store';
import { ChatType } from 'src/enums/messageEnum';
import { useNavigate } from 'react-router-dom';

interface MessageCardProps {
  message: any;
}

const MessageCard: React.FC<MessageCardProps> = ({ message }) => {
  const { user, userProfiles } = useAuth();
  const navigate = useNavigate();
  const membersKeys = message?.participants && Object?.keys(message?.participants);
  const unSeenCount = useAppSelector((state) => state.Chat?.directChatLastSeenData[message?.id]?.unSeenCount);
  const chatInfo = membersKeys?.length && message?.participants[membersKeys[0]];
  const chatMateId = message?.participants?.find((id) => id !== user?._id);
  const chatMateData = useMemo(() =>
    userProfiles?.find((u) => u?._id === chatMateId),
    [userProfiles, chatMateId]
  );
  const username = useMemo(() =>
    `${chatMateData?.firstName || ""} ${chatMateData?.lastName || ""}`.trim(),
    [chatMateData?.firstName, chatMateData?.lastName]
  );

  const imageUrl = useMemo(() =>
    FileStorage.userProfileGet(user?.businessId, chatMateId),
    [user?.businessId, chatMateId]
  );

  return (

    <div className={`${Styles.messageCard} ${unSeenCount > 0 ? Styles.unread : ''}`} onClick={() =>
      navigate(`/messages/direct/${message?.id}`, {
        state: {
          chatType: ChatType.Direct,
          to: chatInfo?._id,
          isChatInfoAvailable: true,
          currentDirectChat: message
        },
      })
    }>
      <div className={Styles.messageHeader}>
        <div className={Styles.senderInfo}>
          <RenderAvatar
            size="xx-small"
            image={imageUrl}
            name={username}
            varaint='round'
          />
          <div className={Styles.senderDetails}>
            <span className={Styles.senderName}>{username}</span>
            <span className={Styles.timeAgo}>{moment(message?.lastSentMessage?.createdAt).fromNow()}</span>
          </div>
        </div>
        {unSeenCount > 0 && <div className={Styles.unreadDot}></div>}
      </div>
      <p className={Styles.messageText}>
        {message?.lastSentMessage ? (
          <span className={Styles.UserMessage}>
            {parseMentionsLastMsg(message?.lastSentMessage?.text).map((part: any, i: number) =>
              part.type === 'mention' ? (
                <span key={i} className="MentionTag">@{part.name}</span>
              ) : (
                <span key={i}>{part.content}</span>
              )
            )}
          </span>
        ) : null}
      </p>
    </div>
  );
};

export default MessageCard;
