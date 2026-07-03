import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import RenderAvatar from '../common/RenderAvatar';
import Styles from './styles.module.scss';
import './styles.module.scss';
import { capitalizeUppercaseSentence } from 'src/utils/text';
import WsUserLastSeen from './WsUserLastSeen';
import { useAuth } from 'src/hooks/useAuth';
import TruncateWithTooltip from '../TruncateWithTooltip';
import { parseMentionsLastMsg } from 'src/utils/trimmer';
import { domainConfig } from 'src/hooks/useDomainConfig';
const WorkspaceDefaultLogo = domainConfig.logos.workspace

interface IGroupChatList {
  id?: string;
  workspaceId?: string;
  customClass?: string;
  onClick?: Function;
  wsImgURL?: string;
  username?: string;
  user_message?: string;
  subSpaceMessage?: string;
  message?: string;
  subspaces?: any;
  newMessagesCount?: number;
  currentUserId?: any;
}

const GroupChatList = ({
  id = '',
  workspaceId = '',
  customClass,
  wsImgURL,
  username,
  user_message,
  message,
}: IGroupChatList) => {
  const params = useParams();
  const [unReadMessageCount, setUnReadMessageCount] = useState(0);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (params?.id == id) return;
  }, [user_message, message]);

  return (
    <>

      <div className={`${Styles.ChatBoxMainWrapper} ${customClass}`} onClick={() => {
        navigate(`/messages/workspaces/${workspaceId}`, {
          state: {
            info: 'groupChat',
            workspaceId,
            unReadMessageCount,
          },
        });
      }} >
        <div className={Styles.ChatBoxMain}>
          <div className={Styles.AvatarMain}>
            <RenderAvatar
              image={wsImgURL ? wsImgURL : WorkspaceDefaultLogo}
              name={`${username}`}
              varaint="round"
              size="m-small"
            />
          </div>
          <div className={Styles.UserInfo}>
            <div className={Styles.UserNameMain}>
              <div className={Styles.UserName}><TruncateWithTooltip text={capitalizeUppercaseSentence(username)} limit={13} /></div>
            </div>
            {user_message ? (
              <div className={Styles.UserMessage}>
                {parseMentionsLastMsg(user_message, 28).map((part: any, i: number) => 
                  part.type === 'mention' ? (
                    <span key={i} className="MentionTag">@{part.name}</span>
                  ) : (
                    <span key={i}>{part.content}</span>
                  )
                )}
              </div>
            ) : null}

          </div>
          <WsUserLastSeen userId={user?._id} chatId={id} />

        </div>
      </div>

    </>
  );
};

export default GroupChatList;
