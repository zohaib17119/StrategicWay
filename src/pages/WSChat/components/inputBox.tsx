import { Dropdown } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { useEffect, useRef, useState } from "react";
import { RiSendPlane2Line } from "react-icons/ri";
import { FiPlus } from "react-icons/fi";
import MessageSelectedView from "./MessageSelectedView";
import { scrollToBottom } from "src/business/Chat";
import EmojiPicker from "emoji-picker-react";
import { BsEmojiSmile } from "react-icons/bs";
import CreateVideoModal from "src/components/Modals/CreateVideoModal";
import VideoAttachmentMenu from "./VideoAttachmentMenu";
import AttachmentSelectedView from "./AttachmentSelectedView";
import { v4 as uuid } from "uuid";
import AudioAttachmentMenu from "./AudioAttachmentMenu";
import UploadFileToChatModal from "src/components/Modals/UploadFileToChatModal";
import { IWSChatReplyMessageReference } from "src/types";
import UploadFileToSpaceModal from "src/components/Modals/UploadFileToSpaceModal";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { MentionInput } from "src/components/MentionInput";
import { useMentions } from "src/hooks/useMention";
import { sendUserNotificationAction } from "src/store/apps/notification";
import { SendMessageToUsers } from "src/types/notification";
import { FaSpinner } from "react-icons/fa";
import { addMessagesToWsChat, updateMessagesToWsChat } from "src/store/apps/chat";
import { MessageLastActionType, MessageType } from "src/enums/messageEnum";
import { IWSMessage } from "src/types/chat";
import { getSyncedNow, initTimeSync } from "src/utils/timeSync";
import { domainConfig } from "src/hooks/useDomainConfig";
interface IQueuedMessage {
  storedMessage: string;
  uploadAttachments: any[];
  currentUserId: string;
  chatMateId: string;
  chatId: string;
  businessId: string;
  replyMessage: IWSChatReplyMessageReference | null;
  videoAttachments: File[];
  audioAttachments: any[];
  fileAttachments: any[];
  clientMessageId: string;
  optimisticMessage: IWSMessage;
  clientOrder: number;
  clientCreatedAt: number;
}
interface IInputBox {

  currentUserId: string,
  chatMateId: string,
  chatId: string,
  businessId: string,
  replyMessage: IWSChatReplyMessageReference | null,
  currentUserName: string,
  wsParticipantIds: string[],
  emptyDirectMessageChatMessageReference: Function,
  directMsgSendHandler: Function,
  setReplyMessage: Function,
  selectedOption: string,
  editClicked: String
  setTypingStatus: any,
  onRegisterQueuedMessage?: (message: IQueuedMessage) => void,
  onMessageSent?: (messageId: string) => void,
}


export const InputBox = (props: IInputBox) => {

  const { currentUserName, chatMateId, currentUserId, chatId, businessId, directMsgSendHandler, setReplyMessage, selectedOption, wsParticipantIds, editClicked, setTypingStatus, onRegisterQueuedMessage, onMessageSent } = props

  const [uploadAttachments, setUploadAttachments] = useState([]);

  const [uploadFilesPathway, setUploadFilesPathway] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const replyMessage = props.replyMessage
  const [preferenceEditReplyMessage, setPreferenceEditReplyMessage] =
    useState('');
  const emojiPickerRef = useRef(null);
  const chatRef = useRef(null);
  const [ShowUploadModal, setShowUploadModal] = useState(false);
  const [toggleRecordVideoPopUp, setToggleRecordVideoPopUp] = useState(false);
  const [clearAttachmentModal, setClearAttachmentModal] = useState(false)
  const [toggleUploadFilesToSpace, setToggleUploadFilesToSpace] = useState(false);
  const [videoAttachments, setVideoAttachments] = useState<File[]>([]);
  const [fileAttachments, setFileAttachments] = useState([]);
  const [audioAttachments, setAudioAttachments] = useState([]);
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const [sendQueue, setSendQueue] = useState<IQueuedMessage[]>([]);
  const sendQueueRef = useRef<IQueuedMessage[]>([]);
  const isSendingRef = useRef(false);
  const [isSending, setIsSending] = useState(false);
  const [inputResetKey, setInputResetKey] = useState(0);
  const [clearSignal, setClearSignal] = useState(0);
  const clientOrderRef = useRef(0);
  const messageTextRef = useRef("");

  // Message text state for mention functionality
  const [messageText, setMessageText] = useState("");

  // Initialize mentions hook
  const {
    convertToStoredFormat,
    clearMessage,
    extractMentionedUserIds,
  } = useMentions({
    currentUserId,
    businessId,
  });

  useEffect(() => {
    sendQueueRef.current = sendQueue;
  }, [sendQueue]);

  useEffect(() => {
    initTimeSync();
  }, []);

  useEffect(() => {
    messageTextRef.current = "";
    setMessageText("");
    clearMessage();
    setInputResetKey((prev) => prev + 1);
    setClearSignal((prev) => prev + 1);
    setUploadAttachments([]);
    setVideoAttachments([]);
    setAudioAttachments([]);
    setFileAttachments([]);
    setUploadFilesPathway("");
    setSelectedMessage(null);
    setPreferenceEditReplyMessage("");
    setShowEmojiPicker(false);
    setReplyMessage(null);
  }, [chatId]);

  const sendQueuedMessage = async (next: IQueuedMessage) => {
    const sentMessage = await directMsgSendHandler(
      next.storedMessage,
      next.uploadAttachments,
      next.currentUserId,
      next.chatMateId,
      next.chatId,
      next.businessId,
      next.replyMessage,
      next.videoAttachments,
      next.audioAttachments,
      next.fileAttachments,
      next.clientMessageId,
      next.clientOrder,
      next.clientCreatedAt
    );

    const finalMessage = sentMessage
      ? { ...sentMessage, localStatus: "sent" }
      : { ...next.optimisticMessage, localStatus: "sent" };

    dispatch(updateMessagesToWsChat({
      chatId: next.chatId,
      latestMessage: finalMessage
    }));
    onMessageSent?.(next.clientMessageId);

    const mentionedUserIds = extractMentionedUserIds(next.storedMessage, currentUserId);
    if (chatId && mentionedUserIds.length > 0 && wsParticipantIds?.length > 0) {
      const validMentionedIds = mentionedUserIds.filter((id) => wsParticipantIds.includes(id));
      if (validMentionedIds.length > 0) {
        const MentionUsernotification: SendMessageToUsers = {
          isInApp: true,
          isPush: true,
          userIds: validMentionedIds,
          type: "notification",
          notificationMessage: `${currentUserName} mentioned you in a workspace chat`,
          title: "You have been mentioned",
          icon: domainConfig.logos.favicon,
          body: `${currentUserName} mentioned you in a workspace chat`,
          sound: "sound",
          isSilent: false,
          click_action: "",
          notificationType: "WORKSPACE",
          button_action: {
            url: `/messages/workspaces/${chatId}`,
            buttonText: "View Message",
          },
          inAppRedirect: `/messages/workspaces/${chatId}`,
          inAppIcon: domainConfig.logos.favicon
        };

        dispatch(sendUserNotificationAction(MentionUsernotification));
      }
    }
  };

  const processQueue = async () => {
    if (isSendingRef.current) return;
    if (!sendQueueRef.current.length) {
      setIsSending(false);
      return;
    }

    isSendingRef.current = true;
    try {
      while (sendQueueRef.current.length) {
        const next = sendQueueRef.current[0];
        const hasAttachments = Boolean(
          (next.videoAttachments && next.videoAttachments.length) ||
          (next.audioAttachments && next.audioAttachments.length) ||
          (next.fileAttachments && next.fileAttachments.length) ||
          (next.uploadAttachments && next.uploadAttachments.length)
        );

        if (hasAttachments) {
          setIsSending(false);
          sendQueuedMessage(next).catch((error) => {
            console.error("Error sending message:", error);
            dispatch(updateMessagesToWsChat({
              chatId: next.chatId,
              latestMessage: { ...next.optimisticMessage, localStatus: "failed" }
            }));
          });
          sendQueueRef.current = sendQueueRef.current.slice(1);
          setSendQueue((prev) => prev.slice(1));
          continue;
        }

        try {
          setIsSending(true);
          await sendQueuedMessage(next);
        } catch (error) {
          console.error("Error sending message:", error);
          dispatch(updateMessagesToWsChat({
            chatId: next.chatId,
            latestMessage: { ...next.optimisticMessage, localStatus: "failed" }
          }));
        } finally {
          setIsSending(false);
        }
        sendQueueRef.current = sendQueueRef.current.slice(1);
        setSendQueue((prev) => prev.slice(1));
      }
    } finally {
      isSendingRef.current = false;
      setIsSending(false);
    }
  };
  useEffect(() => {
    if (!sendQueue.length || isSendingRef.current) return;
    processQueue();
  }, [sendQueue]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!messageText.trim() && !uploadAttachments.length && !videoAttachments.length && !audioAttachments.length && !fileAttachments.length) {
      return;
    }
    const qtextmessaeg = messageTextRef.current || messageText;
    messageTextRef.current = "";
    setClearSignal((prev) => prev + 1);
    setMessageText("");
    clearMessage();
    setInputResetKey((prev) => prev + 1);
    const storedMessage = convertToStoredFormat(qtextmessaeg);
    const clientMessageId = uuid();
    clientOrderRef.current += 1;
    const clientOrder = clientOrderRef.current;
    await initTimeSync();
    const clientCreatedAt = getSyncedNow();

    const createLocalAttachmentData = (files) =>
      files?.map((file) => ({
        name: file?.name || "attachment",
        url: file?.url || (file ? URL.createObjectURL(file) : ""),
      })) || [];

    const isOnline = navigator.onLine;
    const optimisticMessage: IWSMessage = {
      id: clientMessageId,
      businessId: businessId,
      text: qtextmessaeg,
      videoAttachmentsData: createLocalAttachmentData(videoAttachments),
      audioAttachmentsData: createLocalAttachmentData(audioAttachments),
      fileAttachmentsData: createLocalAttachmentData(fileAttachments),
      senderId: currentUserId,
      recipientId: chatMateId,
      attachments: [],
      chatId: chatId,
      readByUserIds: [currentUserId],
      emotionReactions: {},
      messageType: MessageType.WorkSpace,
      messageHash: clientMessageId,
      createdBy: currentUserId,
      createdAt: clientCreatedAt,
      updatedAt: clientCreatedAt,
      clientCreatedAt: clientCreatedAt,
      isDeleted: false,
      readBy: [],
      messageLastActionType: MessageLastActionType.WorkSpace,
      replyMessage: replyMessage,
      isTextEdited: false,
      localStatus: isOnline ? "pending" : "failed",
      clientOrder: clientOrder,
    };

    dispatch(addMessagesToWsChat({
      chatId,
      messages: [optimisticMessage],
      addPosition: "end"
    }));

    const queued: IQueuedMessage = {
      storedMessage,
      uploadAttachments: [...uploadAttachments],
      currentUserId,
      chatMateId,
      chatId,
      businessId,
      replyMessage: replyMessage ? replyMessage : null,
      videoAttachments: [...videoAttachments],
      audioAttachments: [...audioAttachments],
      fileAttachments: [...fileAttachments],
      clientMessageId,
      optimisticMessage,
      clientOrder,
      clientCreatedAt
    };
    onRegisterQueuedMessage?.(queued);
    if (isOnline) {
      setSendQueue((prev) => [...prev, queued]);
    }

    setUploadAttachments([]);
    setSelectedMessage(null);
    setPreferenceEditReplyMessage("");
    setUploadFilesPathway("");
    setShowEmojiPicker(false);
    scrollToBottom(chatRef);
    setVideoAttachments([]);
    setAudioAttachments([]);
    setFileAttachments([]);
    setClearAttachmentModal(true);
    if (replyMessage) {
      setReplyMessage(null);
    }

  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    // Handle form submission
    // console.log("akjflsdkfjsldf",event.keyCode)
    if (event.keyCode === 13 && event.shiftKey) {
      return;
    } else if (event.keyCode === 13) {
      event.preventDefault();
      event.stopPropagation();
      submitHandler(event as any);
    }
  };
  // Handle clicks outside emoji picker
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target)
      ) {
        setShowEmojiPicker(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleEmojiClick = (emoji) => {
    const newText = messageText + emoji?.emoji;
    setMessageText(newText);
  };
 

  return (
    <>
      {selectedOption !== 'message' ? null :
        <div>
          <form onSubmit={submitHandler} className={Styles.ChatInputBoxMainWrapper}>
            {showEmojiPicker && (
              <div ref={emojiPickerRef} className={Styles.EmojiPickerBoxMain}>
                <EmojiPicker onEmojiClick={handleEmojiClick} />
              </div>
            )}

            {/* {uploadAttachments ? (
            <div
              style={{
                position: "absolute",
                bottom: "70px",
                borderTop: "2px solid var(--color-c9)",
                width: "100%",
                marginTop: "10px",
              }}
            ></div>
          ) : (
            <div
              style={{
                position: "relative",
                bottom: "10px",
                borderTop: "2px solid var(--color-c9)",
                width: "100%",
                marginTop: "10px",
              }}
            ></div>
          )} */}

            {replyMessage ? <MessageSelectedView
              replyMessage={replyMessage}
              emptyDirectMessageChatMessageReference={props.emptyDirectMessageChatMessageReference}
              chatId={chatId}
              msgSendingSignal={isSending}
              selectedMessage={selectedMessage}
              preferenceEditReplyMessage={preferenceEditReplyMessage}
              setPreferenceEditReplyMessage={setPreferenceEditReplyMessage}
              setSelectedMessage={setSelectedMessage}
              setInputTextOfMessage={null}
              setUploadAttachments={setUploadAttachments}
              setUploadFilesPathway={setUploadFilesPathway}
              setReplyMessage={setReplyMessage}
            />
              : null}

            {
              audioAttachments.length || videoAttachments.length || fileAttachments.length ?
                <AttachmentSelectedView
                  emptyDirectMessageChatMessageReference={props.emptyDirectMessageChatMessageReference}
                  chatId={chatId}
                  msgSendingSignal={isSending}
                  uploadFilesPathway={uploadFilesPathway}
                  selectedMessage={selectedMessage}
                  preferenceEditReplyMessage={preferenceEditReplyMessage}
                  setPreferenceEditReplyMessage={setPreferenceEditReplyMessage}
                  setSelectedMessage={setSelectedMessage}
                  setInputTextOfMessage={null}
                  setUploadAttachments={setUploadAttachments}
                  setUploadFilesPathway={setUploadFilesPathway}
                  audioAttachments={audioAttachments}
                  setAudioAttachments={setAudioAttachments}
                  videoAttachments={videoAttachments}
                  setVideoAttachments={setVideoAttachments}
                  fileAttachments={fileAttachments}
                  setFileAttachments={setFileAttachments}
                /> : null}

            <div className={Styles.ChatInputBoxMain}>
              <div className={Styles.UploadButtonMainWrapper}>
                <Dropdown placement="top" className={"dropdown-qambar chatDropDown"}>
                  <Dropdown.Toggle variant="Info" className="dropdown-qambar" >
                    <FiPlus className={Styles.UploadIcon} />
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item onClick={() => setShowUploadModal(true)}>
                      Upload file to chat
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => setToggleUploadFilesToSpace(true)} >
                      Upload file to space
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>

              <div className={`${Styles.MessageInputBox} ${Styles.mentionInputWrapper}`}>
                <MentionInput
                  currentUserId={currentUserId}
                  businessId={businessId}
                  key={inputResetKey}
                  clearSignal={clearSignal}
                  placeholder="Type Something Here..."
                  value={messageText}
                  onTextChange={(text) => {
                    messageTextRef.current = text;
                    setMessageText(text);
                  }}
                  onKeyDown={handleKeyDown}
                  disabled={false}
                  editClicked={editClicked}
                  setFileAttachments={setFileAttachments}
                  setTypingStatus={setTypingStatus}
                />
              </div>
              <AudioAttachmentMenu menuToggle={(uploadType, uploadMedia) => {
                uploadMedia.id = uuid();
                setAudioAttachments((previousUploadAttachments) => [...previousUploadAttachments, ...[uploadMedia]]);
                setUploadFilesPathway(uploadType);
              }}
              />
              <VideoAttachmentMenu menuToggle={() => { setToggleRecordVideoPopUp(!toggleRecordVideoPopUp); }} />
              <span onClick={() => setShowEmojiPicker(!showEmojiPicker)}><BsEmojiSmile className={Styles.EmojiIcon} />  </span>

            </div>
            <button
            //  className={`${Styles.SendButton} ${isSending ? Styles.SendButtonDisabled : null}`}
             className={`${Styles.SendButton} `}
              type="submit">
              {/* {isSending ?
                <span className="loader_spinner mx-0">
                  <FaSpinner />
                </span>
                : <RiSendPlane2Line />
              } */}
               <RiSendPlane2Line />
            </button>
          </form>
        </div>
      }

      {/* <UploadFileModal
        show={ShowUploadModal}
        uploadFilesPathway={uploadFilesPathway}
        uploadFile={(files) => setUploadAttachments(files)}
        setShow={setShowUploadModal}
        setUploadFilesPathway={setUploadFilesPathway}
        varient="messagesScreenFileUploader"
      /> */}
      <UploadFileToSpaceModal
        show={toggleUploadFilesToSpace}
        setShow={setToggleUploadFilesToSpace}
        varient="messagesScreenFileUploader"
        workspaceId={location?.state?.workspaceId}
      />

      <UploadFileToChatModal
        show={ShowUploadModal}
        setShow={setShowUploadModal}
        varient="messagesScreenFileUploader"
        setFileAttachments={setFileAttachments}

        clearAttachmentModal={clearAttachmentModal}
        setClearAttachmentModal={setClearAttachmentModal}
      />


      <CreateVideoModal
        show={toggleRecordVideoPopUp}
        onHide={() => setToggleRecordVideoPopUp(false)}
        title={"Record Video"}
        onStop={(assetType, mediaAsset) => {
          if (assetType == 'video') {
            mediaAsset.id = uuid();
            setVideoAttachments((previousUploadAttachments: File[]) => [...previousUploadAttachments, mediaAsset]);
            setUploadFilesPathway(assetType);
          }
        }}
      />

    </>
  )

};
