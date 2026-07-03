/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { BsReply, BsClock, BsXCircle } from "react-icons/bs";
import { BiLike, BiSolidLike, BiCheckDouble } from "react-icons/bi";
import moment from "moment";
import { Dropdown } from "react-bootstrap";
import Styles from "./styles.module.scss";
import "react-loading-skeleton/dist/skeleton.css";

const PDF =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png";
const DOCX =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png";
const SHEET =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png";

import MessageAction from "src/components/ChatMessage/components/messageActions";
import { FileStorage } from "src/Services/FileStorage.service";
import { useAppSelector } from "src/store";
import {
  IAudioAttachmentData,
  IDirectChatReplyMessageReference,
  IDirectMessageEmotions,
  IFileAttachmentData,
  IVideoAttachmentData,
  IDirectMessage,
} from "src/types/chat";
import { EmojiCode } from "src/enums/messageEnum";
import { getFileExtension, getMediaType } from "src/utils/chat";
import { cleanUserMentions, TrimmerWithSpanStrcuture } from "src/utils/trimmer";
import ChatFullScreenModal from "src/components/Modals/ChatFullScreenModal";
import DocumentViewer from "src/components/DocumentViewer";
import Heading from "src/components/common/Heading";
import RenderAvatar from "src/components/common/RenderAvatar";
import { UserPresenceStatus } from "src/components/Presence";
import { useTextProcessor } from "src/hooks/usePlainTextToMentionTextProcess";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { useAuth } from "src/hooks/useAuth";
import ConfirmationModal from "src/components/Modals/ConfirmationModal";
import EmojiPickerPopover from "src/pages/WSChat/components/WSChatMessage/EmojiPopUp";

interface IDirectChatMessageProps {
  senderId: string;
  businessId: string;
  recipientId: string;
  audioAttachments: IAudioAttachmentData[];
  videoAttachments: IVideoAttachmentData[];
  fileAttachments: IFileAttachmentData[];
  currentUserId: string;
  emotionReactions: IDirectMessageEmotions;
  chatId: string;
  messageId: string;
  createdBy: string;
  text: string;
  isDeleted: boolean;
  createdAt: number;
  clientCreatedAt?: number;
  replyMessage: IDirectChatReplyMessageReference;
  isTextEdited: boolean;
  addEmojiReactionOnDirectMsg: Function;
  removeEmojiReactionOnDirectMsg: Function;
  setDirectMessageChatMessageReference: Function;
  handleDeleteMessage: Function;
  setEditMessage: Function;
  setEditClicked: Function;
  handleTaskChange: any;
  setSearchedMessage:any;
  showTickBlue:boolean,
  samesender:boolean,
  shouldAddSenderGap?: boolean;
  localStatus?: "pending" | "sent" | "failed";
  onResendMessage?: (message: IDirectMessage) => void;
  message?: IDirectMessage;
}

const getReactionCount = (
  emotionReactions: IDirectMessageEmotions | undefined,
  emojiCode: EmojiCode
) => {
  try {
    if (emotionReactions && emotionReactions[emojiCode]) {
      return emotionReactions[emojiCode].length;
    }
    return 0;
  } catch (error) {
    console.error(`Error fetching reaction count for ${emojiCode}:`, error);
    return 0;
  }
};

const ChatMessage = (props: IDirectChatMessageProps) => {
  const {
    senderId,
    businessId,
    chatId,
    messageId,
    createdBy,
    text,
    isDeleted,
    emotionReactions,
    addEmojiReactionOnDirectMsg,
    removeEmojiReactionOnDirectMsg,
    createdAt,
    clientCreatedAt,
    currentUserId: userId,
    replyMessage,
    audioAttachments,
    videoAttachments,
    fileAttachments,
    setEditMessage,
    isTextEdited,
    handleDeleteMessage,
    setDirectMessageChatMessageReference,
    setSearchedMessage,
    setEditClicked,
    showTickBlue,
    handleTaskChange,
    samesender,
    shouldAddSenderGap,
    localStatus,
    onResendMessage,
    message,
  } = props;

  const toMillis = (value: any) => {
    if (value == null) return value;
    if (typeof value === "number") return value < 1e12 ? value * 1000 : value;
    if (typeof value?.toMillis === "function") return value.toMillis();
    if (typeof value?.seconds === "number") {
      const nanos = typeof value?.nanoseconds === "number" ? value.nanoseconds : 0;
      return value.seconds * 1000 + Math.floor(nanos / 1e6);
    }
    return value;
  };
  const serverCreatedAtTime = toMillis(createdAt);
  const clientCreatedAtTime = toMillis(clientCreatedAt);
  const displaySource = serverCreatedAtTime && serverCreatedAtTime > 0
    ? serverCreatedAtTime
    : (localStatus === "pending" ? 0 : (clientCreatedAtTime || 0));
  const localMsgCreatedAtTime = displaySource ? moment(displaySource).format("h:mm A") : "";
  const msgCreatedAtTime = serverCreatedAtTime || clientCreatedAtTime || createdAt;
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const { userProfiles, fetchAssociationsByIdsIfMissing } = useAuth()
  const senderProfile = useMemo(
    () => userProfiles?.find((u) => u?._id === createdBy) ?? userProfiles?.find((u) => u?._id === senderId),
    [userProfiles, createdBy, senderId]
  );

  useEffect(() => {

    // Fetch the sender/creator profile if missing
    const missing: string[] = [];
    if (createdBy && !userProfiles?.some((u) => u._id === createdBy)) missing.push(createdBy);
    if (senderId && !userProfiles?.some((u) => u._id === senderId)) missing.push(senderId);
    if (missing.length) fetchAssociationsByIdsIfMissing(missing);
  }, [createdBy, senderId, userProfiles, fetchAssociationsByIdsIfMissing]);

  const username = useMemo(
    () => `${senderProfile?.firstName || ""} ${senderProfile?.lastName || ""}`.trim() || "Anonymous",
    [senderProfile?.firstName, senderProfile?.lastName,userProfiles]
  );

  const [processedText, setProcessedText] = useState<JSX.Element[]>([]);
  const [processedReplyText, setProcessedReplyText] = useState<JSX.Element[]>([]);
  const [text_reply, setTextReply] = useState("");
  const [SelectedFile, setSelectedFile] = useState<{ name: string | null; url: string | null; type: string | null }>({
    name: null,
    url: null,
    type: null,
  });
  const [FullScreenModal, setFullScreenModal] = useState(false);
  const { processTextWithMentionsAndLinks } = useTextProcessor();
  const [toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup] = useState(false);
  const scrollToMessageId = useAppSelector((state) => state.Chat.scrollToChatMessageId[chatId]); // kept as in your code

  // Open attachments in the full-screen modal with detected type info.
  const toggleFullscreen = (attachment: any, fileInfo: string) => {
    setSelectedFile({ ...attachment, type: fileInfo });
    setFullScreenModal(true);
  };
  // Flatten emoji reactions into an iterable list for rendering.
  const emojidata = Object.entries(emotionReactions || {}).map(([key, value]) => ({
    emoji: key,
    ids: value
  }));
  // Render attachment UI based on file extension / media type.
  const recognizeAttachmentTypeAndReturn = (attachment: any, attachmentType?: string) => {
    const fileInfo = getFileExtension(attachment);
    if (!attachmentType) {
      attachmentType = getMediaType(fileInfo);
    }

    if (["svg", "jpeg", "png", "jpg", "webp", "gif", "xml"].includes(fileInfo)) {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <img fetchPriority="high" decoding="async"src={attachment?.url} alt="chat image" className={Styles.imagesStyling} />
        </div>
      );
    } else if (attachmentType === "video") {
      return (
        <div className={Styles.attachParent}>
          <video controls>
            <source src={attachment?.url} />
          </video>
        </div>
      );
    } else if (attachmentType === "audio") {
      return audioAttachments.map((audioAttachment, index) => {
        return (
          <audio controls key={index}>
            <source src={audioAttachment?.url} type="audio/ogg" />
            Your browser does not support the audio element.
          </audio>
        );
      });
    } else if (fileInfo === "pdf") {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white " customClasses="" variant="heading6" />
          </div>
          <img fetchPriority="high" decoding="async"loading="lazy" src={PDF} alt="file" className={Styles.documentsStyling} />
        </div>
      );
    } else if (["doc", "docx"].includes(fileInfo)) {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 headingOverflow" customClasses="online-text" variant="heading6" />
          </div>
          <img fetchPriority="high" decoding="async"loading="lazy" src={DOCX} alt="file" className={Styles.documentsStyling} />
        </div>
      );
    } else if (fileInfo === "csv") {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 headingOverflow" customClasses="online-text" variant="heading6" />
          </div>
          <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className={Styles.documentsStyling} />
        </div>
      );
    } else if (["ppt", "pptx"].includes(fileInfo)) {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 " customClasses="online-text" variant="heading6" />
          </div>
          <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className={Styles.documentsStyling} />
        </div>
      );
    } else if (["xls", "xlsx"].includes(fileInfo)) {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 " customClasses="online-text" variant="heading6" />
          </div>
          <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className={Styles.documentsStyling} />
        </div>
      );
    } else if (fileInfo === "txt") {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 " customClasses="online-text" variant="heading6" />
          </div>
          <img fetchPriority="high" decoding="async"loading="lazy" src={DOCX} alt="file" className={Styles.documentsStyling} />
        </div>
      );
    }
    return null;
  };

   const onLikePress = async (chatId, messageId, userId, businessId, reactionCode) => {
    if (isLikedByCurrentUser(reactionCode)) {
      removeEmojiReactionOnDirectMsg(reactionCode, chatId, messageId, userId, businessId);
    } else {
      addEmojiReactionOnDirectMsg(reactionCode, chatId, messageId, userId, businessId);
    }
  };

   const isLikedByCurrentUser = (reactionCode) => {
    if (emotionReactions && emotionReactions[reactionCode] && userId) {
      return (
        emotionReactions[reactionCode] && emotionReactions[reactionCode].includes(userId)
      );
    } else false;
  };

  const renderVideoAttachments = () => (
    <>
      {videoAttachments?.map((videoAttachment, index) => (
        <div key={index}>{recognizeAttachmentTypeAndReturn(videoAttachment, "video")}</div>
      ))}
    </>
  );

  const renderAudioAttachments = () => (
    <>
      {audioAttachments?.map((audioAttachment, index) => (
        <div key={index}>{recognizeAttachmentTypeAndReturn(audioAttachment)}</div>
      ))}
    </>
  );

  const renderFileAttachments = () => (
    <>
      {fileAttachments?.map((fileAttachment: IFileAttachmentData, index) => (
        <div key={index}>{recognizeAttachmentTypeAndReturn(fileAttachment)}</div>
      ))}
    </>
  );

  const onReplyDirectMessage = (senderId: string, text: string, msgCreatedAtTime: number) => {
    const attachments: any[] = [];
    setDirectMessageChatMessageReference({
      senderId,
      text,
      msgCreatedAtTime,
      attachments,
      chatId,
      messageId,
    } as IDirectChatReplyMessageReference);
  };

  const height = "";

  // Scroll to message
  useEffect(() => {
    const messageElement = document.getElementById(`messageId::${messageId}`);
    if (messageElement) {
      messageElement.scrollIntoView({ behavior: "auto", block: "end" });
    }
  }, [messageId]);

  // Process text + reply text
  useEffect(() => {
    const processed = text ? processTextWithMentionsAndLinks(text,senderId === userId ? true : false) : [];
    const replyProcessed = replyMessage?.text ? processTextWithMentionsAndLinks(replyMessage.text,senderId === userId ? true : false) : [];
    setProcessedText(processed);
    setProcessedReplyText(replyProcessed);
  }, [text, replyMessage?.text]);

  const proceedToDeleteMsg = () => {
    handleDeleteMessage(messageId)
    setToggleConfirmationTrashPopup(false);
  };

  const toggleDeleteConfirmationPopup = () => {
    setToggleConfirmationTrashPopup(!toggleConfirmationTrashPopup);
  };

  const renderStatusRow = () => (
    <div className='w-100 d-flex justify-content-end align-items-center' style={{ marginTop: "-2px", marginBottom: "-8px" }}>
      <span className={Styles.Localtime} title={localStatus}>
        {localMsgCreatedAtTime}
      </span>
      {senderId === userId && (
        <>
          <span className={Styles.LocalStatus} title={localStatus}>
            {localStatus === "pending" ? <BsClock /> :
              localStatus === "failed" ? <BsXCircle /> :
              <BiCheckDouble size={16} color={showTickBlue ? "#4fc3f7" : "#7d7f80ff"} />}
          </span>
          {localStatus === "failed" && onResendMessage && message ? (
            <button className={Styles.ResendButton} onClick={() => onResendMessage(message)}>Resend</button>
          ) : null}
        </>
      )}
    </div>
  );


  return (
    <div key={messageId} id={`messageId::${messageId}`} ref={messagesEndRef}>
      <div className=''>
        {!samesender &&
      <div
        className={`${Styles.DirectMessageUserInfo} ${
          shouldAddSenderGap ? Styles.DirectMessageUserInfoWithGap : ""
        }`}
      >
        <div className="position-relative">
          <RenderAvatar
            image={FileStorage.userProfileGet(businessId, createdBy)}
            name={username}
            varaint="round"
            size="small"
            customClass="chatAvatarResp"
          />
          {senderId && businessId && (
            <span className={Styles.directMemberStatus}>
              <UserPresenceStatus
                userId={senderId}
                businessId={businessId}
                fetchFromReduxOnly={true}
                showOfflineSymbol={true}
              />
            </span>
          )}

        </div>
        <div className={Styles.DirectMessageUsername}>{username}</div>
        <div className={Styles.DirectMessageTime}>{localMsgCreatedAtTime}</div>
        {isTextEdited && <div className={Styles.Edit}>— Edited</div>}
      </div>}

        {replyMessage?.text ? (
          <div className={`${Styles.DirectMessageReplied} cursorPointer ${Styles?.ReplyMessage}`}
          onClick={()=>{
            setSearchedMessage({...replyMessage,id:replyMessage?.messageId,createdAt:replyMessage?.msgCreatedAtTime})}}
            role="button"
            tabIndex={0}
            onKeyDown={(e)=>{
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSearchedMessage({...replyMessage,id:replyMessage?.messageId,createdAt:replyMessage?.msgCreatedAtTime});
              }
            }}
          >
            <div>
              <BsReply className="f20" />
            </div>
            <div className="d-flex align-items-center">{TrimmerWithSpanStrcuture(cleanUserMentions(replyMessage?.text), 100)}</div>
          </div>
        ) : null}
       <div className={Styles.MessageBoxMainWrapper} style={{ position: "relative" }}>
            <div className={` w-100 d-flex justify-content-end  ${Styles.dropdownWrapper}`}>
          {!isDeleted && 
            <div className={` emojiTriggerBtn d-flex`}>
                            {/* <span onClick={() => setShowEmojiPicker(!showEmojiPicker)}><BsEmojiSmile className={Styles.EmojiIcon} />  </span> */}
                            <EmojiPickerPopover onPick={(reactionCode)=>{
                              onLikePress(chatId, messageId, userId, businessId,reactionCode)
                            }} />
              
            <div style={{ marginRight: '20px' }} >
              <Dropdown className={`${Styles.dots}`} onClick={(e) => {/*e.stopPropagation()*/ }}>
                <Dropdown.Toggle className={Styles.dotIcon}>
                  <HiOutlineDotsHorizontal />
                </Dropdown.Toggle>
                <Dropdown.Menu className={Styles.dropdownMenu}>
                 {senderId == userId && <Dropdown.Item
                    onClick={() => toggleDeleteConfirmationPopup()}
                  >
                    Delete Message
                  </Dropdown.Item>}
                 {senderId == userId && 
                  <Dropdown.Item
                    onClick={() => {
                      setEditMessage({ messageId, text, chatId })}}>
                    Edit Message
                  </Dropdown.Item>}
                  <Dropdown.Item
                   onClick={() => {
                     setEditClicked(text + "" + msgCreatedAtTime)
                     onReplyDirectMessage(senderId, text, msgCreatedAtTime)
                       }}  >
                    Reply
                  </Dropdown.Item>
                  <Dropdown.Item
                    onClick={() => {
                      handleTaskChange(text)}}>
                    Create Task
                  </Dropdown.Item>
                  </Dropdown.Menu>
              </Dropdown>
            </div>
            </div>
          }
            </div>
        {isDeleted ? (
          <div className={Styles.DeletedMessage}>
            <em> Message was deleted</em>
          </div>
        ) : (
          <>
            {(videoAttachments?.length || audioAttachments?.length || fileAttachments?.length) && text ? (
              <div
                className={`${senderId === userId ? Styles.MyMessage : Styles.SenderMessage
                  } `}
                style={{ position: "relative", width: "410px", margin: "10px 0" }}
              >
                {videoAttachments?.length > 0 && (
                  <div className={Styles.imgWrap} style={{ marginBottom: "8px" }}>
                    {renderVideoAttachments()}
                  </div>
                )}

                {audioAttachments?.length > 0 && (
                  <div className={Styles.imgWrap} style={{ marginBottom: "8px" }}>
                    {renderAudioAttachments()}
                  </div>
                )}

                {fileAttachments?.length > 0 && (
                  <div className={Styles.imgWrap} style={{ marginBottom: "8px" }}>
                    {renderFileAttachments()}
                  </div>
                )}

                <div>
                  {processedText}
                  <span className={senderId === userId ? "myMsg" : "otherMsg"}></span>
                </div>
                {renderStatusRow()}
              </div>
            ) : (
              <>
                <div className={videoAttachments?.length ? Styles.AttachmentMainWrapper : undefined}>
                  <div className={videoAttachments?.length ? Styles.imgWrap : undefined}>
                    {videoAttachments?.length ? renderVideoAttachments() : null}
                  </div>
                </div>

                <div className={audioAttachments?.length ? Styles.AttachmentMainWrapper : undefined}>
                  <div className={audioAttachments?.length ? Styles.imgWrap : undefined}>
                    {audioAttachments?.length ? renderAudioAttachments() : null}
                  </div>
                </div>

                <div className={fileAttachments?.length ? Styles.AttachmentMainWrapper : undefined}>
                  <div className={fileAttachments?.length ? Styles.imgWrap : undefined}>
                    {fileAttachments?.length ? renderFileAttachments() : null}
                  </div>
                </div>

                <div className={Styles.MessageBoxMainWrapper} style={{ position: "relative" }}>
                  {text && (
                    <div className={`${senderId === userId ? Styles.MyMessage : Styles.SenderMessage}`}>
                      {processedText}
                      <span className={senderId === userId ? "myMsg" : "otherMsg"}></span>
                      {renderStatusRow()}
                    </div>
                  )}
                </div>
              </>
            )}
          </>
        )}
        {!text && (videoAttachments?.length || audioAttachments?.length || fileAttachments?.length) > 0 && (
          renderStatusRow()
        )}
      </div>

      {/* {!isDeleted && (
        <div className={Styles.ActionButton}>
          <div
            className={Styles.ReplyButton}
            onClick={() => {
              setEditClicked(text+""+msgCreatedAtTime)
              onReplyDirectMessage(senderId, text, msgCreatedAtTime)}}
          >
            Reply
          </div>
          <div
            className={Styles.LikeButton}
            onClick={() => onLikePress(chatId, messageId, userId, businessId)}
          >
            {isLikedByCurrentUser() ? (
              <BiSolidLike className={Styles.LikedMessage} />
            ) : (
              <BiLike className={Styles.LikedMessage} />
            )}
            {getReactionCount(emotionReactions, EmojiCode.Like) || null}
          </div>
        </div>
      )} */}

       <div className={`d-flex ${Styles.UsersEmojis}`}>
                {/* <div className={Styles.ActionButton}> */}
                  {emojidata?.map((item)=>{
                  return(
                    item?.ids?.length > 0  ?
                    
                    <Dropdown
                    className="custom-dots"
                    // onMouseEnter={() => setShow(true)}
                    // onMouseLeave={() => setShow(false)}
                    // show={show}
                  >
                    <Dropdown.Toggle
                      className="dot-icon"
                      // variant="link"
                      bsPrefix="p-0 border-0 bg-transparent"
                      id={`dropdown-${messageId}`} >
                      <div className={Styles.LikeButton} >
                        <span>{item?.emoji} {item?.ids?.length}</span>
                      </div>
                    </Dropdown.Toggle>
                    <Dropdown.Menu className="custom-dropdown-menu px-2">
                      {item?.ids?.map((i) => {
                        
                        const likeUser = userProfiles?.find((u) => u?._id === i)
                        const likeUsername = (likeUser?.firstName || "") + " " + (likeUser?.lastName || "")
                        // const likeUser = wsParticipants?.find((el) => el?._id == i)
                        return (
                          <div className="d-flex  align-items-center py-1">
                            <div className=''>
                              <RenderAvatar
                                image={FileStorage.userProfileGet(businessId, i)}
                                name={likeUsername}
                                varaint="round"
                                size="x-small" />
                            </div>
                            <div className={`px-2 noWrap fs-`}><small>{likeUsername}</small></div>
                          </div>
                        )
                      })}
                    </Dropdown.Menu>
                  </Dropdown> : null
                  )})}
                 
                </div>
      {["svg", "jpeg", "png", "jpg", "webp", "gif", "xml"].includes(SelectedFile?.type || "") ? (
        <ChatFullScreenModal
          fullScreen={true}
          header={SelectedFile?.name}
          show={FullScreenModal}
          setShow={setFullScreenModal}
          Component={
            <div className={Styles.FullScreenContainerWrapper}>
              <img fetchPriority="high" decoding="async"src={SelectedFile?.url || ""} alt={SelectedFile?.name || ""} />
            </div>
          }
        />
      ) : (
        <ChatFullScreenModal
          fullScreen={true}
          header={SelectedFile?.name}
          show={FullScreenModal}
          setShow={setFullScreenModal}
          Component={
            <DocumentViewer
              url={SelectedFile?.url || ""}
              extension={SelectedFile?.type || ""}
              height={""}
            />
          }
        />
      )}
      <Suspense>
          <ConfirmationModal
              show={toggleConfirmationTrashPopup}
              onHide={() => setToggleConfirmationTrashPopup(false)}
              okLabel={"YES"}
              cancelLabel={"NO"}
              title={"Confirmation!"}
              confirmation={"Are you sure you want to delete this message?"}
              cancel={() => setToggleConfirmationTrashPopup(false)}
              proceed={proceedToDeleteMsg} 
          />
      </Suspense>
      </div>
    
    </div>
  );
};

export default React.memo(ChatMessage);