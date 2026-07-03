import { Col, Row, Dropdown } from "react-bootstrap";
import Styles from "../styles.module.scss";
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
import { ISPtMsgSendHandlerPayload } from "src/hooks/form/useInboxChat";
import { MentionInput } from "src/components/MentionInput";
import { useMentions } from "src/hooks/useMention";
import { FaSpinner } from "react-icons/fa";
import { ISubSpaceMessage } from "src/types/chat";
import { MessageLastActionType, MessageType } from "src/enums/messageEnum";
import { getSyncedNow, initTimeSync } from "src/utils/timeSync";

interface IInputBox {
  currentUserId: string;
  chatMateId: string;
  subspaceId: string;
  workspaceId: string;
  businessId: string;
  replyMessage: IWSChatReplyMessageReference | null;
  editClicked: string;
  setTypingStatus: (isTyping: boolean) => void;

  emptyDirectMessageChatMessageReference: Function;
  SPtMsgSendHandler: (payload: ISPtMsgSendHandlerPayload) => Promise<ISubSpaceMessage | void>;
  setReplyMessage: Function;
  onLocalMessage?: (message: ISubSpaceMessage) => void;
  onLocalMessageUpdate?: (message: ISubSpaceMessage) => void;
}

interface IQueuedMessage {
  payload: ISPtMsgSendHandlerPayload;
  optimisticMessage: ISubSpaceMessage;
}

export const InputBox = (props: IInputBox) => {
  const {
    chatMateId,
    currentUserId,
    subspaceId,
    workspaceId,
    businessId,
    SPtMsgSendHandler,
    setReplyMessage,
    editClicked,
    setTypingStatus,
    onLocalMessage,
    onLocalMessageUpdate
  } = props;

  const [uploadAttachments, setUploadAttachments] = useState<any[]>([]);
  const [uploadFilesPathway, setUploadFilesPathway] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const replyMessage = props.replyMessage;
  const [preferenceEditReplyMessage, setPreferenceEditReplyMessage] =
    useState("");
  const emojiPickerRef = useRef<HTMLDivElement | null>(null);
  const inputContainer = useRef<HTMLDivElement | null>(null);
  const chatRef = useRef<HTMLDivElement | null>(null);
  const [ShowUploadModal, setShowUploadModal] = useState(false);
  const [toggleRecordVideoPopUp, setToggleRecordVideoPopUp] = useState(false);
  const [clearAttachmentModal, setClearAttachmentModal] = useState(false);

  const [toggleUploadFilesToSpace, setToggleUploadFilesToSpace] =
    useState(false);

  const [videoAttachments, setVideoAttachments] = useState<File[]>([]);
  const [fileAttachments, setFileAttachments] = useState<any[]>([]);
  const [audioAttachments, setAudioAttachments] = useState<any[]>([]);
  const location = useLocation();

  const [messageText, setMessageText] = useState("");
  const [sendQueue, setSendQueue] = useState<IQueuedMessage[]>([]);
  const sendQueueRef = useRef<IQueuedMessage[]>([]);
  const isSendingRef = useRef(false);
  const [isSending, setIsSending] = useState(false);
  const [inputResetKey, setInputResetKey] = useState(0);
  const [clearSignal, setClearSignal] = useState(0);
  const messageTextRef = useRef("");

  const { convertToStoredFormat, clearMessage } = useMentions({
    currentUserId,
    businessId,
  });

  useEffect(() => {
    sendQueueRef.current = sendQueue;
  }, [sendQueue]);

  useEffect(() => {
    initTimeSync();
  }, []);

  const sendQueuedMessage = async (next: IQueuedMessage) => {
    const sentMessage = await SPtMsgSendHandler(next.payload);
    const finalMessage = sentMessage
      ? { ...sentMessage, localStatus: "sent" }
      : { ...next.optimisticMessage, localStatus: "sent" };
    onLocalMessageUpdate?.(finalMessage);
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
        try {
          setIsSending(true);
          await sendQueuedMessage(next);
        } catch (error) {
          console.error("Error sending message:", error);
          onLocalMessageUpdate?.({ ...next.optimisticMessage, localStatus: "failed" });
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

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();

    // prevent empty messages without attachments
    if (
      !messageText.trim() &&
      !uploadAttachments.length &&
      !videoAttachments.length &&
      !audioAttachments.length &&
      !fileAttachments.length
    ) {
      return;
    }

    try {
      const qtextmessaeg = messageTextRef.current || messageText;
      messageTextRef.current = "";
      setClearSignal((prev) => prev + 1);
      setMessageText("");
      clearMessage();
      setInputResetKey((prev) => prev + 1);
      const storedMessage = convertToStoredFormat(qtextmessaeg);
      await initTimeSync();
      const clientCreatedAt = getSyncedNow();
      const clientMessageId = uuid();
      const isOnline = navigator.onLine;

      const createLocalAttachmentData = (files: any[]) =>
        files?.map((file) => ({
          name: file?.name || "attachment",
          url: file?.url || (file ? URL.createObjectURL(file) : ""),
        })) || [];

      const payload: ISPtMsgSendHandlerPayload = {
        text: storedMessage,
        attachments: uploadAttachments,
        senderId: currentUserId,
        recipientId: chatMateId,
        subspaceId,
        workspaceId,
        businessId,
        replyMessage,
        videoAttachments,
        audioAttachments,
        fileAttachments,
        clientCreatedAt: clientCreatedAt,
        clientMessageId: clientMessageId,
      };

      const optimisticMessage: ISubSpaceMessage = {
        id: clientMessageId,
        businessId,
        attachments: [],
        subspaceId,
        workspaceId,
        emotionReactions: {},
        senderId: currentUserId,
        isDeleted: false,
        isEdited: false,
        readBy: [],
        readByUserIds: [currentUserId],
        recipientId: chatMateId,
        text: qtextmessaeg,
        videoAttachmentsData: createLocalAttachmentData(videoAttachments),
        audioAttachmentsData: createLocalAttachmentData(audioAttachments),
        fileAttachmentsData: createLocalAttachmentData(fileAttachments),
        messageHash: clientMessageId,
        messageType: MessageType.Subspace,
        messageLastActionType: MessageLastActionType.Created,
        replyMessage: replyMessage,
        createdAt: clientCreatedAt,
        updatedAt: clientCreatedAt,
        createdBy: currentUserId,
        clientCreatedAt: clientCreatedAt,
        localStatus: isOnline ? "pending" : "failed",
      };

      onLocalMessage?.(optimisticMessage);
      if (isOnline) {
        setSendQueue((prev) => [...prev, { payload: { ...payload, text: storedMessage }, optimisticMessage }]);
      }

      // reset UI state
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
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if ((event as any).keyCode === 13 && (event as any).shiftKey) {
      return;
    } else if ((event as any).keyCode === 13) {
      event.preventDefault();
      event.stopPropagation();
      submitHandler(event as any);
    }
  };

  // emoji picker outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        emojiPickerRef.current &&
        !(emojiPickerRef.current as any).contains(event.target)
      ) {
        setShowEmojiPicker(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <Row style={{ position: "relative", bottom: "0px" }}>
        <Col className={Styles.chatReplyWrapper}>
          {showEmojiPicker && (
            <div ref={emojiPickerRef} className={Styles.emojiPicker}>
              <EmojiPicker
                onEmojiClick={(emoji) => {
                  setMessageText((t) => t + (emoji?.emoji ?? ""));
                }}
              />
            </div>
          )}

          <form onSubmit={submitHandler} style={{ position: "relative", bottom: "0" }}>
            {replyMessage ? (
              <MessageSelectedView
                replyMessage={replyMessage}
                emptyDirectMessageChatMessageReference={
                  props.emptyDirectMessageChatMessageReference
                }
                chatId={subspaceId}
                msgSendingSignal={isSending}
                selectedMessage={selectedMessage}
                preferenceEditReplyMessage={preferenceEditReplyMessage}
                setPreferenceEditReplyMessage={setPreferenceEditReplyMessage}
                setSelectedMessage={setSelectedMessage}
                // switched to controlled state -> no direct input ref
                setInputTextOfMessage={null}
                setUploadAttachments={setUploadAttachments}
                setUploadFilesPathway={setUploadFilesPathway}
                setReplyMessage={setReplyMessage}
              />
            ) : null}

            {audioAttachments.length ||
            videoAttachments.length ||
            fileAttachments.length ? (
              <AttachmentSelectedView
                emptyDirectMessageChatMessageReference={
                  props.emptyDirectMessageChatMessageReference
                }
                chatId={subspaceId}
                msgSendingSignal={isSending}
                uploadFilesPathway={uploadFilesPathway}
                selectedMessage={selectedMessage}
                preferenceEditReplyMessage={preferenceEditReplyMessage}
                setPreferenceEditReplyMessage={setPreferenceEditReplyMessage}
                setSelectedMessage={setSelectedMessage}
                // switched to controlled state -> no direct input ref
                setInputTextOfMessage={null}
                setUploadAttachments={setUploadAttachments}
                setUploadFilesPathway={setUploadFilesPathway}
                audioAttachments={audioAttachments}
                setAudioAttachments={setAudioAttachments}
                videoAttachments={videoAttachments}
                setVideoAttachments={setVideoAttachments}
                fileAttachments={fileAttachments}
                setFileAttachments={setFileAttachments}
              />
            ) : null}

            <div className={Styles.alignTheChatReplyBarAndButton}>
              <div
                ref={inputContainer}
                className={`${Styles.chatReplyBar} ${
                  selectedMessage && "mt-0"
                }`}
              >
                <div className={Styles.plusIconForAddingFile}>
                  <span className="cursor-pointer">
                    <Dropdown placement="top" className={"dropdown-qambar chatDropDown"}>
                      <Dropdown.Toggle variant="Info" className="dropdown-qambar px-0">
                        <FiPlus className={Styles.plusIcon} />
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        <Dropdown.Item onClick={() => setShowUploadModal(true)}>
                          Upload file to chat
                        </Dropdown.Item>
                        <Dropdown.Item
                          onClick={() => setToggleUploadFilesToSpace(true)}
                        >
                          Upload file to space
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </span>
                </div>

                {/* REPLACED TEXTAREA WITH MENTION INPUT */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <MentionInput
                    currentUserId={currentUserId}
                    businessId={businessId}
                    key={inputResetKey}
                    clearSignal={clearSignal}
                    placeholder="Type Something Here"
                    value={messageText}
                  onTextChange={(text) => {
                    messageTextRef.current = text;
                    setMessageText(text);
                  }}
                  onKeyDown={handleKeyDown}
                  disabled={false}
                  setFileAttachments={setFileAttachments}
                  editClicked={editClicked}
                  setTypingStatus={setTypingStatus}

                  />
                </div>

                <AudioAttachmentMenu
                  menuToggle={(uploadType, uploadMedia) => {
                    (uploadMedia as any).id = uuid();
                    setAudioAttachments((previousUploadAttachments) => [
                      ...previousUploadAttachments,
                      ...[uploadMedia],
                    ]);
                    setUploadFilesPathway(uploadType);
                  }}
                />
                <VideoAttachmentMenu
                  menuToggle={() => {
                    setToggleRecordVideoPopUp(!toggleRecordVideoPopUp);
                  }}
                />
                <span
                  className="cursor-pointer"
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                >
                  <BsEmojiSmile className={Styles.MainMegIconStyle} />
                </span>
              </div>

              <button
                className={`${Styles.sendBtn} ${selectedMessage && "mt-0"} ${
                  isSending ? Styles.disabledButton : ""
                }`}
                type="submit"
                disabled={false}
              >
                  {isSending ?
                <span className="loader_spinner mx-0">
                  <FaSpinner />
                </span>
                : <RiSendPlane2Line />
              }
              </button>
            </div>
          </form>
        </Col>
      </Row>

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
          if (assetType === "video") {
            (mediaAsset as any).id = uuid();
            setVideoAttachments((previousUploadAttachments: File[]) => [
              ...previousUploadAttachments,
              mediaAsset,
            ]);
            setUploadFilesPathway(assetType);
          }
        }}
      />
    </>
  );
};
