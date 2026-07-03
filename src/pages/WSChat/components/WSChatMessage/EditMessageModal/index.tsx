import { useEffect, useRef, useState } from "react";
import { Modal, } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { IDirectChatHandleEditMessagePayload } from "src/types";
import { RiSendPlane2Line } from "react-icons/ri";
import { RxCross1 } from "react-icons/rx";
import { RootState, useAppSelector } from "src/store";
import { useAuth } from "src/hooks/useAuth";
import { MentionInput } from "src/components/MentionInput";
import { useMentions } from "src/hooks/useMention";

interface IEditMessageModal {
  editMessage: IDirectChatHandleEditMessagePayload,
  setEditMessage: (payload: IDirectChatHandleEditMessagePayload) => void
  handleEditWSMessageText: (chatId: string, messageId: string, newText: string, businessId: string) => void
}

const EditMessageModal = ({
  editMessage,
  setEditMessage,
  handleEditWSMessageText
}: IEditMessageModal) => {
  const { user } = useAuth()

  const businessId: string = user?.businessId
  const messageInputRef = useRef('')
  const [value, setValue] = useState<string>("")

  // bring the *same* mention behavior as your send box:
  // - initialize MentionInput with the STORED mention format (e.g. "[@John|123] hello")
  // - capture plain text changes via onTextChange
  // - on submit, convert plain text back to STORED format so it renders as clickable spans in the feed
  const { convertToStoredFormat } = useMentions({
    currentUserId: user?._id,
    businessId,
  });

  useEffect(() => {
    const initial = editMessage?.text || ""
    setValue(initial)               // pass stored format to MentionInput via `value`
    messageInputRef.current = initial
  }, [editMessage])

  const HandleSubmit = async (e) => {
    e.preventDefault();
    if (!editMessage) return;
    const plainText = value ?? ""
    const storedMessage = convertToStoredFormat(plainText)   // ensure mentions are saved in token format
    await handleEditWSMessageText(
      editMessage.chatId,
      editMessage.messageId,
      storedMessage,
      businessId
    )

    messageInputRef.current = ""
    setEditMessage(null);
  };

  const onPopupClose = () => {
    setEditMessage(null);
  };

  return (
    <>
      <Modal
        show={!!editMessage}
        onHide={() => onPopupClose()}
        aria-labelledby="contained-modal-title-vcenter"
        dialogClassName={Styles.AddGoalModal}
        contentClassName={Styles.AddGoalModalBody}
        centered
      >
        <div className={Styles.CrossButton} ><RxCross1 className={Styles.CrossButtonIcon} onClick={() => onPopupClose()} /></div>
        <div className={Styles.MainHeading}>Edit Message</div>
        {/* <div className={Styles.OldMessage}>{editMessage?.text}</div> */}

        <div className={Styles.MessageInputBox}>
          <MentionInput
            currentUserId={user?._id}
            businessId={businessId}
            placeholder="Type a message"
            value={value}
            onTextChange={(val) => {
              setValue(val);
              messageInputRef.current = val;
            }}
          />
          <button className={`${Styles.SendButton}`} onClick={(e) => HandleSubmit(e)}>
            <RiSendPlane2Line />
          </button>
        </div>
      </Modal>
    </>
  );
};

export default EditMessageModal;
