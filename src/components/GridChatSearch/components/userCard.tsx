
import Styles from "./styles.module.scss";

import "react-loading-skeleton/dist/skeleton.css";
import { capitalizeUppercaseSentence } from "src/utils/text";
import RenderAvatar from "../../common/RenderAvatar";
import { IDirectMessage } from 'src/types/chat';
import { FileStorage } from "../../../Services/FileStorage.service";
import { parseMentionsLastMsg } from "src/utils/trimmer";

interface UserCardProps {
  onClick: Function;
  username: string;
  chatMateName: string;
  lastSentMessage?: IDirectMessage;
  businessId: string;
  chatMateId: string;
  lastSentMessageTime?: string;
}

const DirectUserCard = ({
  onClick,
  username,
  businessId,
  chatMateId,
  chatMateName,
  lastSentMessage,
  lastSentMessageTime = '',
}: UserCardProps) => {
  return (
    <>
      <div className={Styles.ChatBoxMainWrapper} onClick={() => onClick()} key={chatMateId} >
        <div className={Styles.ChatBoxMain}>
          <div className={Styles.AvatarMain}>
            <RenderAvatar image={FileStorage.userProfileGet(businessId, chatMateId)} name={chatMateName} varaint="round" size="x-small" />

          </div>
          <div className={Styles.UserInfo}>
            <div className={Styles.UserNameMain}>
              <div className={Styles.UserName}>{capitalizeUppercaseSentence(username)}</div>
              <div className={Styles.UnReadCountMain}>
                <div className={Styles.UnReadCountCircle}>{lastSentMessageTime}</div>
              </div>
            </div>
            {/* {lastSentMessage ?
              <div className={Styles.UserMessage}>{lastSentMessage?.text || ''}</div>
              : null} */}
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
        </div>
      </div>
    </>

  );
};

export default DirectUserCard;
