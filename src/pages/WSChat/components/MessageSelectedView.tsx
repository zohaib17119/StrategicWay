import Styles from "./styles.module.scss";
import SwiperCore from "swiper";
import { Navigation, Pagination, } from 'swiper/modules';
import { IDirectChatReplyMessageReference } from "src/types/chat";
import _isEmpty from 'lodash/isEmpty'
import { BsReply } from "react-icons/bs";
import { TrimmerWithSpanStrcuture } from "src/utils/trimmer";
import { FaTimes } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useTextProcessor } from 'src/hooks/usePlainTextToMentionTextProcess';

SwiperCore.use([Navigation, Pagination]);

interface IMessageSelectedViewProps {
  selectedMessage: any;
  preferenceEditReplyMessage: any;
  setSelectedMessage: any;
  setInputTextOfMessage: any;
  setPreferenceEditReplyMessage: any;
  setUploadAttachments: any;
  setUploadFilesPathway: any;
  msgSendingSignal: boolean;
  chatId: string;
  replyMessage: IDirectChatReplyMessageReference;
  emptyDirectMessageChatMessageReference: Function;
  setReplyMessage: Function;

}

const MessageSelectedView = ({
  selectedMessage,
  preferenceEditReplyMessage,
  setSelectedMessage,
  setInputTextOfMessage,
  setPreferenceEditReplyMessage,
  setUploadAttachments,
  setUploadFilesPathway,
  msgSendingSignal,
  replyMessage,
  emptyDirectMessageChatMessageReference,
  chatId,
  setReplyMessage
}: IMessageSelectedViewProps) => {
  const [processedText, setProcessedText] = useState<JSX.Element[]>([]);
  const { processTextWithMentionsAndLinks } = useTextProcessor();
  // Process text when it changes
  useEffect(() => {
    if (replyMessage?.text) {
      const processed = processTextWithMentionsAndLinks(replyMessage?.text,null,true);
      setProcessedText(processed);
    }
  }, [replyMessage?.text]);

  if (!_isEmpty(replyMessage)) {

    return (
      <div className={Styles.ReplyMessageMainWrapper}>
        <div className={`${Styles.ReplyMessageBox}`}>
          <div><BsReply /></div>
          <div className={`${Styles.ReplyMessage} ReplyMessageCont`}>{TrimmerWithSpanStrcuture(processedText,310)}</div>
        </div>
        <div>
          <FaTimes className={`${Styles.ReplyMessageCancelButton}`}
            onClick={() => {
              if (!msgSendingSignal) {
                setSelectedMessage(null);
                setReplyMessage(null)
                setUploadAttachments([]);
                setUploadFilesPathway("");
                emptyDirectMessageChatMessageReference(chatId)
              }
            }}
          />
        </div>
      </div>
    );
  } else return null;
};

export default MessageSelectedView;
