import { useState, useEffect, lazy } from "react";
import { useParams } from "react-router-dom";
import { useInboxChat } from "src/hooks/form/useInboxChat";
import Styles from "./styles.module.scss";
import "react-loading-skeleton/dist/skeleton.css";
import { usePresence } from "src/hooks/usePresence";
const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));
import { UserPresenceStatus } from "src/components/Presence";

interface ChatUserProfileProps {
  customClass?: string;
  onClick?: Function;
  userImg?: string;
  username?: string;
  time?: string;
  chatId?: string;
  businessId?: string;
  userId?: string;
  chatMemberIds?: string[];

}

const DirectChatUserProfile = ({ customClass, onClick, userImg, username, chatId, businessId = "", userId = "" }: ChatUserProfileProps) => {
  const { getUnReadMessages } = useInboxChat();
  const params = useParams();
  const [unReadMessageCount, setUnReadMessageCount] = useState(0);
  const [unReadMessageCountNavigate, setUnReadMessageCountNavigate] = useState(0);

  const { isUserOnline } = usePresence();
  const isOnline = isUserOnline(userId, businessId);
  const userPresenceStatus = isOnline ? "Active" : 'Offline';

  const getUnReadMessageCount = async () => {
    const unReadMessagesCount = await getUnReadMessages(chatId);
    setUnReadMessageCount(unReadMessagesCount?.length);
    setUnReadMessageCountNavigate(unReadMessagesCount?.length);
  };
  useEffect(() => {
    if (params?.id == chatId) return;
    getUnReadMessageCount();
  }, [userPresenceStatus]);

  return (
    <div className={Styles.DirectChatUserProfileMainWrapper} onClick={() => {
      setUnReadMessageCount(0);
      onClick(unReadMessageCountNavigate);
      setUnReadMessageCountNavigate(0);
    }}>
      <div className={Styles.DirectChatUserInfoWrapper}>
        <RenderAvatar
          image={userImg}
          name={username}
          varaint="round"
          size="small"
          customClass="chatAvatarResp"
        />
        <div className={Styles.DirectChatUserInfo}>
          <div className={Styles.DirectChatUserName}>{username}</div>
          <div className={Styles.DirectChatUserStatusMain}>

            {userPresenceStatus ? <div className={Styles.DirectChatUserStatus} > {userPresenceStatus}</div> : null}
            {userId && businessId &&
              <div className={Styles.DirectChatUserPresence}>
                <UserPresenceStatus userId={userId} businessId={businessId} showOfflineSymbol={false} />
              </div>
            }
          </div>
        </div>
        {unReadMessageCount > 0 && (
          <div className={Styles.newMessages}>{unReadMessageCount}</div>
        )}
      </div>
    </div >
  );
};

export default DirectChatUserProfile;
