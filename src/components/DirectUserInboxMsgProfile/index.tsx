import React, { useEffect, useMemo } from "react";
import Styles from "./styles.module.scss";

import "react-loading-skeleton/dist/skeleton.css";
import { UserPresenceStatus } from "../Presence";
import { capitalizeUppercaseSentence } from "src/utils/text";
import { FileStorage } from "src/Services/FileStorage.service";
import { IDirectMessage } from "src/types/chat";
import DirectUserLastSeen from "./lastSeen";
import TruncateWithTooltip from "../TruncateWithTooltip";
import MemoizedAvatar from "./MemoizedAvatar"; // ensure path is correct
import { useAuth } from "src/hooks/useAuth";
import { parseMentionsLastMsg } from "src/utils/trimmer";

interface DirectUserInboxMsgProfileProps {
  customClass: string;
  onClick: Function;
  lastSentMessage: IDirectMessage;
  chatId: string;
  businessId: string;
  chatMateId: string;
  currentUserId: string;
  chatMemberIds: string[];
}

const DirectUserInboxMsgProfile = ({
  customClass,
  onClick,
  businessId,
  chatMateId,
  chatId,
  currentUserId,
  lastSentMessage,
}: DirectUserInboxMsgProfileProps) => {
  const { userProfiles, fetchAssociationsByIdsIfMissing } = useAuth();


  useEffect(() => {
    if (!chatMateId) return;
    if (chatMateId === "") return
    fetchAssociationsByIdsIfMissing([chatMateId]);
  }, [chatMateId, userProfiles, fetchAssociationsByIdsIfMissing]);

  const chatMateData = useMemo(() => userProfiles?.find((u) => u?._id === chatMateId), [userProfiles, chatMateId]);
  const username = useMemo(() => `${chatMateData?.firstName || ""} ${chatMateData?.lastName || ""}`.trim(), [chatMateData?.firstName, chatMateData?.lastName]);
  const imageUrl = useMemo(() => FileStorage.userProfileGet(businessId, chatMateId), [businessId, chatMateId]);

  return (
    <>
      <div className={`${Styles.ChatBoxMainWrapper} ${customClass}`} onClick={() => onClick()}>
        <div className={Styles.ChatBoxMain}>
          <div className={Styles.AvatarMain}>
            <MemoizedAvatar imageUrl={imageUrl} username={username} />

            {chatMateId && businessId && (
              <div className={Styles.userPresenceIndicator}>
                <UserPresenceStatus
                  userId={chatMateId}
                  businessId={businessId}
                  showOfflineSymbol={true}
                />
              </div>
            )}
          </div>

          <div className={Styles.UserInfo}>
            <div className={Styles.UserNameMain}>
              <div className={Styles.UserName}>
                <TruncateWithTooltip text={capitalizeUppercaseSentence(username)} limit={15} />
              </div>
            </div>

            {/* {lastSentMessage ? (
              <div className={Styles.UserMessage}>{lastSentMessage?.text || ""}</div>
            ) : null} */}
            {lastSentMessage ? (
              <div className={Styles.UserMessage}>
                {parseMentionsLastMsg(lastSentMessage?.text , 20).map((part: any, i: number) => 
                  part.type === 'mention' ? (
                    <span key={i} className="MentionTag">@{part.name}</span>
                  ) : (
                    <span key={i}>{part.content}</span>
                  )
                )}
              </div>
            ) : null}
          </div>

          <DirectUserLastSeen userId={currentUserId} chatId={chatId} />
        </div>
      </div>
    </>
  );
};

export default React.memo(DirectUserInboxMsgProfile);
