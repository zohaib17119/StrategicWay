import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Dropdown } from 'react-bootstrap';
import SwiperCore from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';
import { BsEmojiSmile, BsReply, BsCheck2, BsClock, BsXCircle } from "react-icons/bs";
const PDF =
  'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/PDF.png';
const DOCX =
  'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png';
const SHEET =
  'https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/google-sheets.png';
import { BiLike, BiSolidLike } from 'react-icons/bi';
import Styles from './styles.module.scss';
import { UserPresenceStatus } from 'src/components/Presence';
import RenderAvatar from 'src/components/common/RenderAvatar';
import { FileStorage } from 'src/Services/FileStorage.service';
import {
  IAudioAttachmentData,
  IDirectChatReplyMessageReference,
  IDirectMessageEmotions,
  IFileAttachmentData,
  IVideoAttachmentData,
  IWSChatHandleEditMessagePayload,
  IWSChatReplyMessageReference,
} from 'src/types/chat';
import { EmojiCode } from 'src/enums/messageEnum';
import moment from 'moment';
import { getFileExtension, getMediaType } from 'src/utils/chat';
import { IWsChatParticipants } from 'src/types/workspace';
import { cleanUserMentions, TrimmerWithSpanStrcuture } from 'src/utils/trimmer';
import ChatFullScreenModal from 'src/components/Modals/ChatFullScreenModal';
import DocumentViewer from 'src/components/DocumentViewer';
import { HiOutlineDotsHorizontal } from 'react-icons/hi';
import Heading from 'src/components/common/Heading';
import { useTextProcessor } from 'src/hooks/usePlainTextToMentionTextProcess';
import ConfirmationModal from 'src/components/Modals/ConfirmationModal';
import EmojiPickerPopover from './EmojiPopUp';

SwiperCore.use([Navigation, Pagination]);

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
  isTextEdited: boolean;
  createdAt: number;
  clientCreatedAt?: number;
  replyMessage: IDirectChatReplyMessageReference;
  wsParticipants?: IWsChatParticipants[]
  addEmojiReactionOnWSMsg: Function;
  removeEmojiReactionOnWSMsg: Function;
  setWSMessageChatMessageReference: Function;
  workspaceId: string;
  handleDeleteMessage: any;
  setEditMessage: any;
  setSearchedMessage: any;
  setEditClicked: any;
  messageReaders: any;
  samesender: any;
  handleTaskChange? : any
  localStatus?: "pending" | "sent" | "failed";
}

const getReactionCount = (emotionReactions, emojiCode) => {
  try {
    // Check if emotionReactions and the specific emojiCode exist
    if (emotionReactions && emotionReactions[emojiCode]) {
      return emotionReactions[emojiCode].length;
    } else {
      // Return a default value if there is an issue
      return 0;
    }
  } catch (error) {
    // Log the error and return a default value
    console.error(`Error fetching reaction count for ${emojiCode}:`, error);
    return 0;
  }
};

const ChatMessage = (props: IDirectChatMessageProps) => {
  const senderId = props?.senderId;
  const chatId = props?.chatId;
  const messageId = props?.messageId;
  const createdBy = props?.createdBy;
  const text = props?.text;
  const isDeleted = props?.isDeleted;
  const businessId = props?.businessId;
  const emotionReactions = props?.emotionReactions;
  const addEmojiReactionOnDirectMsg = props?.addEmojiReactionOnWSMsg;
  const removeEmojiReactionOnDirectMsg = props?.removeEmojiReactionOnWSMsg;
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
  const serverCreatedAtTime = toMillis(props.createdAt);
  const clientCreatedAtTime = toMillis(props.clientCreatedAt);
  const displaySource = serverCreatedAtTime && serverCreatedAtTime > 0
    ? serverCreatedAtTime
    : (props?.localStatus === "pending" ? 0 : (clientCreatedAtTime || 0));
  const displayTime = displaySource ? moment(displaySource).format('h:mm A') : '';
  const localMsgCreatedAtTime = displayTime || '';
  const setWSMessageChatMessageReferenceFunc =
    props.setWSMessageChatMessageReference;
  const userId = props?.currentUserId;
  const replyMessage = props.replyMessage;
  const audioAttachments = props.audioAttachments;
  const videoAttachments = props.videoAttachments;
  const fileAttachments = props.fileAttachments;
  const wsParticipants = props.wsParticipants;
  const isTextEdited = props.isTextEdited;
  const handleDeleteMessage = props.handleDeleteMessage;
  const setEditMessage = props.setEditMessage;
  const setSearchedMessage = props.setSearchedMessage;
  const username = wsParticipants?.find((wsParticipant) => wsParticipant?._id === createdBy)?.name || ''
  const [processedText, setProcessedText] = useState<JSX.Element[]>([]);
  const [processedReplyText, setProcessedReplyText] = useState<JSX.Element[]>([]);
  const [toggleConfirmationTrashPopup, setToggleConfirmationTrashPopup] = useState(false);
  const setEditClicked = props.setEditClicked;
  const messageReaders = props.messageReaders;
  const samesender = props.samesender;
  const handleTaskChange = props.handleTaskChange;
  const localStatus = props.localStatus;

  const [SelectedFile, setSelectedFile] = useState({
    name: null,
    url: null,
    type: null
  })
  const [FullScreenModal, setFullScreenModal] = useState(false);
  const [show, setShow] = useState(false);
  const [showReaders, setShowReaders] = useState(false);
  const { processTextWithMentionsAndLinks } = useTextProcessor();
  const readerLimit = 6
  const emojiPickerRef = useRef(null);
  const emojidata = Object.entries(emotionReactions || {}).map(([key, value]) => ({
  emoji: key,
  ids: value
}));

  const toggleFullscreen = (attachment, fileInfo) => {
    setSelectedFile({ ...attachment, type: fileInfo })
    setFullScreenModal(true)
  }
  const recognizeAttachmentTypeAndReturn = (attachment: any, attachmentType?: string) => {

    const fileInfo = getFileExtension(attachment);
    if (!attachmentType) { attachmentType = getMediaType(fileInfo); }

    if (fileInfo === 'jpg' || fileInfo === 'svg' || fileInfo === 'jpeg' || fileInfo === 'png' || fileInfo === 'webp' || fileInfo === 'gif' || fileInfo === 'xml') {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <img fetchPriority="high" decoding="async" src={attachment?.url} alt="chat image" className={Styles.imagesStyling} />
        </div>
      );
    } else if (attachmentType === 'video') {
      return (
        <div className={Styles.attachParent}  >
          <video controls>
            <source src={attachment?.url} />
          </video>
        </div>
      );

    } else if (attachmentType === 'audio') {
      return audioAttachments.map((audioAttachment, index) => {
        return (
          <audio controls key={index}>
            <source src={audioAttachment?.url} type="audio/ogg" />
            Your browser does not support the audio element.
          </audio>
        );
      })
    } else if (fileInfo == 'pdf') {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white " customClasses="" variant="heading6" />
          </div>
          <img fetchPriority="high" decoding="async" loading="lazy" src={PDF} alt="file" className={Styles.documentsStyling} />
        </div>
      );
    } else if (fileInfo == 'doc' || fileInfo == 'docx') {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 headingOverflow" customClasses="online-text" variant="heading6" />
          </div>
          <img fetchPriority="high" decoding="async" loading="lazy" src={DOCX} alt="file" className={Styles.documentsStyling} />
        </div>
      );
    } else if (fileInfo == 'csv') {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 headingOverflow" customClasses="online-text" variant="heading6" />
          </div>
          <img fetchPriority="high" decoding="async" loading="lazy" src={SHEET} alt="file" className={Styles.documentsStyling} />
        </div>
      );
    } else if (fileInfo == 'ppt' || fileInfo == 'pptx') {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 " customClasses="online-text" variant="heading6" />
          </div>
          <img fetchPriority="high" decoding="async" loading="lazy" src={SHEET} alt="file" className={Styles.documentsStyling} />
        </div>
      );
    } else if (fileInfo == 'xls' || fileInfo == 'xlsx') {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 " customClasses="online-text" variant="heading6" />
          </div>
          <img fetchPriority="high" decoding="async" loading="lazy" src={SHEET} alt="file" className={Styles.documentsStyling} />
        </div>
      );
    } else if (fileInfo == 'txt') {
      return (
        <div className={Styles.attachParent} onClick={() => toggleFullscreen(attachment, fileInfo)}>
          <div className={`${Styles.attachmentHoverEffect}`}>
            <Heading label={attachment?.name} className="c-white f17 " customClasses="online-text" variant="heading6" />
          </div>
          <img fetchPriority="high" decoding="async" loading="lazy" src={DOCX} alt="file" className={Styles.documentsStyling} />
        </div>
      );
    } else return null;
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

  const renderAttachmentsSwiper = () => {
    return (
      <>
        {videoAttachments?.map((videoAttachment, index) => (
          <div key={index}>{recognizeAttachmentTypeAndReturn(videoAttachment, "video")}</div>
        ))}
      </>
    );
  };

  const renderAudioAttachments = () => {
    return (
      <>
        {audioAttachments?.map((audioAttachment, index) => (
          <div key={index}>{recognizeAttachmentTypeAndReturn(audioAttachment)}</div>
        ))}
      </>
    );
  };

  const renderFileAttachments = () => {
    return (
      <>
        {fileAttachments?.map((fileAttachment: IFileAttachmentData, index) => (
          <div key={index}>{recognizeAttachmentTypeAndReturn(fileAttachment)}</div>
        ))}
      </>
    );
  };

  const onReplyWSMessage = (
    senderId: string,
    text: string,
    msgCreatedAtTime: number
  ) => {
    const attachments = [];

    setWSMessageChatMessageReferenceFunc({
      senderId,
      text,
      msgCreatedAtTime,
      attachments,
      chatId,
      messageId,
    } as IWSChatReplyMessageReference);
  };

  useEffect(() => {
    const messageElement = document.getElementById(`messageId::${messageId}`);
    if (messageElement) {
      messageElement.scrollIntoView({ behavior: "auto", block: "end", })
    }
  }, [messageId]);

  useEffect(() => {
    if (text) {
      const processed = processTextWithMentionsAndLinks(text, senderId === userId ? true : false);
      const replyProcessed = processTextWithMentionsAndLinks(replyMessage?.text, senderId === userId ? true : false);
      setProcessedText(processed);
      setProcessedReplyText(replyProcessed);
    }
  }, [text]);

  const height = ""

  const proceedToDeleteMsg = () => {
    handleDeleteMessage(messageId)
    setToggleConfirmationTrashPopup(false);
  };

  const toggleDeleteConfirmationPopup = () => {
    setToggleConfirmationTrashPopup(!toggleConfirmationTrashPopup);
  };
  return (
    <>
      <div key={messageId+"innermessage"} id={`messageIdr::${messageId}`}>

        <div className='d-flex justify-content-between'>
           {!samesender &&
          <div className={Styles.DirectMessageUserInfo}>
            <div className='position-relative pt-3'>
              <RenderAvatar
                image={FileStorage.userProfileGet(businessId, createdBy)}
                name={username}
                varaint="round"
                size="small"
                customClass='chatAvatarResp'
              />
              {senderId && businessId && (
                <span className={Styles.userStatus}>
                  <UserPresenceStatus userId={senderId} businessId={businessId} fetchFromReduxOnly={true} showOfflineSymbol={true} />
                </span>
              )}
            </div>
            <div className={`${Styles.DirectMessageUsername} noWrap`}>{username}</div>
            <div className={`${Styles.DirectMessageTime} noWrap`}>{localMsgCreatedAtTime}</div>
            {/* {replyMessage && (
              <>
                {replyMessage?.text ? (
                  <div className={`${Styles.DirectMessageReplied} cursorPointer`} onClick={()=>{
                    setSearchedMessage({document : {...replyMessage,id:replyMessage?.messageId,createdAt:replyMessage?.msgCreatedAtTime,businessId:businessId,createdBy:replyMessage?.senderId}})
                  }}>
                    <div><BsReply className='f20' /></div>
                 <div className="d-flex align-items-center">{TrimmerWithSpanStrcuture(cleanUserMentions(replyMessage?.text), 100)}</div>
                  </div>
                ) : null}
              </>
            )} */}

          </div>}
          {!isDeleted && senderId == userId && <></>
            // <div
            //   style={{ marginRight: '20px' }}
            // >
            //   <Dropdown className={`${Styles.dots}`} onClick={(e) => {/*e.stopPropagation()*/ }}>
            //     <Dropdown.Toggle className={Styles.dotIcon}>
            //       <HiOutlineDotsHorizontal />
            //     </Dropdown.Toggle>
            //     <Dropdown.Menu className={Styles.dropdownMenu}>
            //       <Dropdown.Item
            //         onClick={() => toggleDeleteConfirmationPopup()}
            //       >
            //         Delete Message
            //       </Dropdown.Item>
            //       <Dropdown.Item
            //         onClick={() => {
            //           setEditMessage({ messageId, text, chatId })}}
            //       >
            //         Edit Message
            //       </Dropdown.Item>
            //     </Dropdown.Menu>
            //   </Dropdown>
            // </div>
          }
        </div>
        <div>
           {replyMessage && (
              <>
                {replyMessage?.text ? (
                  <div className={`${Styles.DirectMessageReplied} cursorPointer ${Styles.ReplyMessage}`} onClick={()=>{
                    setSearchedMessage({document : {...replyMessage,id:replyMessage?.messageId,createdAt:replyMessage?.msgCreatedAtTime,businessId:businessId,createdBy:replyMessage?.senderId}})
                  }}>
                    <div><BsReply className='f20' /></div>
                 <div className="d-flex align-items-center">{TrimmerWithSpanStrcuture(cleanUserMentions(replyMessage?.text), 100)}</div>
                  </div>
                ) : null}
              </>
            )}
          <div className={Styles.MessageBoxMainWrapper} style={{ position: "relative" }}>
            <div className={` w-100 d-flex justify-content-end  ${Styles.dropdownWrapper}`}>
                            {!isDeleted ?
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
                     onReplyWSMessage(senderId, text, msgCreatedAtTime)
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
          :  null
          }
          
            </div>
          {props?.isDeleted ? (
            <div className={Styles.DeletedMessage}>
              <em > Message was deleted</em>
            </div>
          ) : (
            <>
              <div className={videoAttachments?.length ? Styles.AttachmentMainWrapper : null}>
                <div className={videoAttachments?.length ? Styles.imgWrap : null}>
                  {videoAttachments?.length ? renderAttachmentsSwiper() : null}
                </div>
              </div>

              <div className={audioAttachments?.length ? Styles.AttachmentMainWrapper : null}>
                <div className={audioAttachments?.length ? Styles.imgWrap : null}>
                  {audioAttachments?.length ? renderAudioAttachments() : null}
                </div>
              </div>

              <div className={fileAttachments?.length ? Styles.AttachmentMainWrapper : null}>
                <div className={fileAttachments?.length ? Styles.imgWrap : null}>
                  {fileAttachments?.length ? renderFileAttachments() : null}
                </div>
              </div>
            </>
          )}
          

            {text && (
              <div className={`${ senderId === userId ? Styles.MyMessage : Styles.SenderMessage}`}>
                {processedText }
                {isTextEdited && (
                  <span className={Styles.Edit}><strong>(Edited)</strong></span>
                )}
                <div className='w-100 d-flex justify-content-end align-items-center' style={{marginTop:"-2px", marginBottom:"-8px"}}>
                  <span className={Styles.Localtime} title={localStatus}>
                    {localMsgCreatedAtTime}
                  </span>
                  {senderId === userId && (
                    <span className={Styles.LocalStatus} title={localStatus}>
                      {localStatus === "pending" ? <BsClock /> :
                      localStatus === "failed" ? <BsXCircle /> :
                      <BsCheck2 />}
                    </span>
                  )}
                </div>
                
              </div>
            )}
            {!text && (videoAttachments?.length || audioAttachments?.length || fileAttachments?.length) > 0 && (
              <div className='w-100 d-flex justify-content-end align-items-center' style={{marginTop:"-2px", marginBottom:"-8px"}}>
                <span className={Styles.Localtime} title={localStatus}>
                  {localMsgCreatedAtTime}
                </span>
                {senderId === userId && (
                  <span className={Styles.LocalStatus} title={localStatus}>
                    {localStatus === "pending" ? <BsClock /> :
                    localStatus === "failed" ? <BsXCircle /> :
                    <BsCheck2 />}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
       {isDeleted ? null : <div className={Styles.ActionReaderWrapper}>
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
                bsPrefix="p-0 border-0 bg-transparent"
                id={`dropdown-${messageId}`} >
                <div className={Styles.LikeButton} >
                  <span>{item?.emoji} {item?.ids?.length}</span>
                </div>
              </Dropdown.Toggle>
              <Dropdown.Menu className="custom-dropdown-menu px-2">
                {item?.ids?.map((i) => {
                  const likeUser = wsParticipants?.find((el) => el?._id == i)
                  return (
                    <div className="d-flex  align-items-center py-1">
                      <div className=''>
                        <RenderAvatar
                          image={FileStorage.userProfileGet(businessId, i)}
                          name={likeUser?.name}
                          varaint="round"
                          size="x-small" />
                      </div>
                      <div className={`px-2 noWrap fs-`}><small>{likeUser?.name}</small></div>
                    </div>
                  )
                })}
              </Dropdown.Menu>
            </Dropdown> : null
            )})}
           
          </div>
          <div className={`d-flex ${Styles?.readers}`} >
              {messageReaders?.map((item,ind) => {
                if(ind > readerLimit - 1) return
                return (
                <RenderAvatar
                  image={FileStorage.userProfileGet(item?.businessId, item?.userId)}
                  name={item?.userName}
                  varaint="round"
                  size="xx-small"
                  customClass='chatAvatarResp'
                />)
              })}
             {messageReaders?.length > readerLimit ?
              <Dropdown
              className="custom-dots"
              onMouseEnter={() => setShowReaders(true)}
              onMouseLeave={() => setShowReaders(false)}
              show={showReaders}
            >
              <Dropdown.Toggle
                className="dot-icon"
                bsPrefix="p-0 m-0 border-0 bg-transparent"
                id={`dropdown-${messageId}`}
              >
               <RenderAvatar
                  image={null}
                  name={`+ ${messageReaders?.length - readerLimit}`}
                  varaint="round"
                  size="xx-small"
                  customClass='chatAvatarResp'
                />
              </Dropdown.Toggle>
              <Dropdown.Menu className="custom-dropdown-menu px-2">
                {/* <Dropdown.Item > */}
                {messageReaders?.map((item,ind) => {
                  if(ind < readerLimit) return
                  return (
                    <div className="d-flex  align-items-center py-1">
                      <div className=''>
                        <RenderAvatar
                          image={FileStorage.userProfileGet(item?.businessId, item?.userId)}
                          name={item?.userName}
                          varaint="round"
                          size="x-small"
                        />
                      </div>
                      <div className={`px-2 noWrap fs-`}><small>{item?.userName}</small></div>
                    </div>
                  )
                })}
              </Dropdown.Menu>
            </Dropdown>
              : null}
          </div>
        </div>}
        {SelectedFile?.type === "svg" || SelectedFile?.type === "jpeg" || SelectedFile?.type === "png" || SelectedFile?.type === "jpg" || SelectedFile?.type === "webp" || SelectedFile?.type === "gif" || SelectedFile?.type === "webp" || SelectedFile?.type === "xml" ?
          <ChatFullScreenModal fullScreen={true} header={SelectedFile?.name} show={FullScreenModal} setShow={setFullScreenModal} Component={
            <div className={Styles.FullScreenContainerWrapper}>
              <img fetchPriority="high" decoding="async" src={SelectedFile?.url} alt={SelectedFile?.name} />
            </div>
          }
          /> :
          <ChatFullScreenModal fullScreen={true} header={SelectedFile?.name} show={FullScreenModal} setShow={setFullScreenModal} Component={
            <DocumentViewer url={SelectedFile?.url} extension={SelectedFile?.type} height={height} />
          }
          />
        }
      <div key={messageId+"scrollmessage"} id={`messageId::${messageId}`} />
</div>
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
    </>
  );
};

export default React.memo(ChatMessage);