
import Styles from "./styles.module.scss";

import { useEffect, useState } from "react";
import { useMessages } from "src/hooks/form/useMessages";
import { useAppSelector } from "src/store";

interface WsUserLastSeenProps {
  userId: string;
  chatId: string;
}

const WsUserLastSeen = ({ userId, chatId }: WsUserLastSeenProps) => {
  const { getWsChatUnSeenMessageCount } = useMessages(null)
  const chatData = useAppSelector((state) => state.Chat?.WsChatLastSeenData[chatId]);
  const [unSeenCount, setUnSeenCount] = useState(0)
  // unSeenCount
  useEffect(() => {
    if(chatData){
      setUnSeenCount(chatData?.unSeenCount)
    }
  }, [chatData]);
  useEffect(() => {
    if (!chatId || !userId) return;
    if(!chatData?.unSeenCount){
    getWsChatUnSeenMessageCount(userId, chatId);
  }
  }, [chatId, userId]);

  return (
    <div className={Styles.UnReadCountMain}>
      {chatData?.unSeenCount ? <div className={Styles.unseenMsgCount}>{chatData?.unSeenCount}</div> : null}
    </div>
  );
};

export default WsUserLastSeen;
