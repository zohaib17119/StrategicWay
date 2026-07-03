
import Styles from "./styles.module.scss";

import { useEffect } from "react";
import { useMessages } from "src/hooks/form/useMessages";
import { useAppSelector } from "src/store";

interface DirectUserLastSeenProps {
  userId: string;
  chatId: string;
}

const DirectUserLastSeen = ({ userId, chatId }: DirectUserLastSeenProps) => {
  const { getDirectChatUnSeenMessageCount } = useMessages(null)
  const unSeenCount = useAppSelector((state) => state.Chat?.directChatLastSeenData[chatId]?.unSeenCount);

  useEffect(() => {
    if (!chatId || !userId) return;
        if(unSeenCount >= 0) return
    getDirectChatUnSeenMessageCount(userId, chatId);
  }, [chatId, userId]);

  return (
<div className={`${Styles.UnReadCountMain} ms-2`}>
      {unSeenCount ? <div className={Styles.TotalMessageCount}>{unSeenCount}</div> : null}
    </div>
  );
};

export default DirectUserLastSeen;
