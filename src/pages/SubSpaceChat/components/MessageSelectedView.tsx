import Styles from "../styles.module.scss";
import SwiperCore from "swiper";
import { Navigation, Pagination, } from 'swiper/modules';
import { IDirectChatReplyMessageReference } from "src/types/chat";
import _isEmpty from 'lodash/isEmpty'
import { BsReply } from "react-icons/bs";
import { FaTimes } from "react-icons/fa";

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

  if (!_isEmpty(replyMessage)) {

    return (
      <div className={Styles.reply_message} id={Styles.attachmentWrapper} style={{ height: '45px' }}>
        <hr />
        <div className={Styles.overflowWrapper}>
          <div className={Styles.deselect_message_icon_container}>

            <FaTimes
              className={`${Styles.deselect_message_icon}`}
              onClick={() => {
                if (!msgSendingSignal) {
                  setSelectedMessage(null);
                  setReplyMessage(null)
                  setUploadAttachments([]);
                  setUploadFilesPathway("");
                  emptyDirectMessageChatMessageReference(chatId)
                }
              }}
              style={{ pointerEvents: msgSendingSignal ? 'none' : 'auto', cursor: msgSendingSignal ? 'not-allowed' : 'pointer' }}
            />

          </div>
          <div className={`${Styles.selected_message_text_Attachments} f12 oneline-text`}>
            <BsReply className="f18" />
            {replyMessage?.text}
          </div>
        </div>
      </div>
    );
  } else return null;
};

export default MessageSelectedView;
