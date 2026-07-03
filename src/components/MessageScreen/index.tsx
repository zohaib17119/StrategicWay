import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Col, Row, Dropdown } from "react-bootstrap";
import { RiSendPlane2Line } from "react-icons/ri";
import { BsEmojiSmile } from "react-icons/bs";
import EmojiPicker from "emoji-picker-react";
import UploadFileToSpaceModal from "src/components/Modals/UploadFileToSpaceModal";
import CreateVideoModal from "src/components/Modals/CreateVideoModal";
import { useFireStore } from "src/hooks/useFirestore";
import { IUser } from "src/types/auth";
import { useInboxChat } from "src/hooks/form/useInboxChat";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { scrollToBottom, createQueryForMessages } from "src/business/Chat";
import AttachmentMenu from "src/pages/Messages/components/AttachmentMenu";
import MessagesContentView from "src/pages/Messages/components/MessagesContentView";
import MessageSelectedView from "src/pages/Messages/components/MessageSelectedView";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss";
import { FiPlus } from "react-icons/fi";
import { useResourceGroup } from "src/hooks/form/useResourceGroup";
import { useAuth } from "src/hooks/useAuth";

const MessageScreen = () => {
  const initialState = {
    title: "Task Name",
    participantIds: [],
    assigneeId: null,
    description: "Enter Task Description",
    dueDate: new Date(),
    percentage: 0,
    percentageDescription: "",
  };
    const { user } = useAuth();
  const { fireStore, collection, getDataFromFireStore, query, where, orderBy, startAfter, limit, } = useFireStore();
  const { messagesHandler, reactionHandler, realtimeMessageHandler, messageDeleteHandler, } = useInboxChat();
  const { getWorkspacesForDropdown } = useWorkspace();
  const [groupInfoOfFirebase, setGroupInfoOfFirebase] = useState(null);
  const chatRef = useRef(null);
  const { getGroupInfo, store: { groupInfo }, } = useResourceGroup();
  const params = useParams();
  const messageInputRef = useRef(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [ShowUploadModal, setShowUploadModal] = useState(false);
  const [toggleUploadFilesToSpace, setToggleUploadFilesToSpace] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [hasMoreInboxItems, setHasMoreInboxItems] = useState(true);
  const [isChat, setIsChat] = useState(false);
  const [uploadFilesPathway, setUploadFilesPathway] = useState("");
  const [uploadAttachments, setUploadAttachments] = useState([]);
  const [uploadedAttachments, setUploadedAttachments] = useState([]);
  const [disableFormIfSubmit, setDisableFormIfSubmit] = useState(false);
  const [scrollbarMounted, setScollbarMounted] = useState(false);
  const [preferenceEditReplyMessage, setPreferenceEditReplyMessage] = useState("");
  const [show, setShow] = useState(false);
  const [toggleRecordVideoPopUp, setToggleRecordVideoPopUp] = useState(false);
  const [chooseTask, setChooseTask] = useState({ ...initialState });
  const emojiPickerRef = useRef(null);
  let unsubscribe: any;

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!disableFormIfSubmit) {
      setDisableFormIfSubmit(true);
      await messagesHandler(
        messageInputRef.current.value,
        uploadAttachments,
        uploadFilesPathway,
        preferenceEditReplyMessage,
        selectedMessage,
        "groupChat",
        "",
        groupInfoOfFirebase?.id,
        groupInfo?.members
      );
      setUploadAttachments([]);
      setUploadedAttachments([]);
      setUploadFilesPathway("");
      if (messageInputRef?.current) {
        messageInputRef.current.value = '';
      }
      setSelectedMessage(null);
      setPreferenceEditReplyMessage("");
      setShowEmojiPicker(false);
      setDisableFormIfSubmit(false);
      setTimeout(() => {
        scrollToBottom(chatRef);
      }, 500);
    }
  };
  const onLikePress = async (likeStatus, messageCollectionId, chat) => {
    if (!disableFormIfSubmit) {
      setDisableFormIfSubmit(true);
      await reactionHandler(
        likeStatus,
        messageCollectionId,
        chat,
        groupInfoOfFirebase?.id
      );
      setDisableFormIfSubmit(false);
    }
  };
  const handleKeyDown = (event) => {
    if (event.keyCode === 13 && event.shiftKey) {
      return;
    } else if (event.keyCode === 13) {
      submitHandler(event);
    }
  };
  const attachFirebaseRealTimeListenerForGroupMessages = async (lastDocument = null, chatId = groupInfoOfFirebase?.id) => {
    if (chatId) {
      let queries = await createQueryForMessages(
        collection,
        fireStore,
        `chat/${chatId}/messages`,
        query,
        where,
        "groupId",
        chatId,
        orderBy,
        limit,
        lastDocument,
        startAfter
      );
      unsubscribe = await realtimeMessageHandler(
        `chat/${chatId}/messages`,
        queries,
        true,
        chatId,
        setHasMoreInboxItems,
      );
    } else {
      setIsChat(true);
    }
  };

  const onReplyEditPress = (selectedMessage, selectionType) => {
    if (selectionType == "edit") {
      messageInputRef.current.value = selectedMessage?.text;
      messageInputRef?.current?.focus();
    }
    if (selectedMessage?.attachments?.length > 0) {
      setUploadedAttachments(selectedMessage?.attachments);
      setUploadFilesPathway(selectedMessage?.attachments[0]?.type);
    }
    setSelectedMessage(selectedMessage);
    setPreferenceEditReplyMessage(selectionType);
  };

  const onMessageDelete = async (selectedMessageForDeletion) => {
    await messageDeleteHandler(
      selectedMessageForDeletion,
      groupInfoOfFirebase?.id
    );
  };

  const onAddToTaskPress = (selectedMessage) => {
    setShow(!show);
    setChooseTask((previousState) => ({
      ...previousState,
      ["title"]: selectedMessage?.text,
    }));
  };

  const resetFields = () => {
    setChatMessages([]);
    setHasMoreInboxItems(true);
    if (messageInputRef.current) {
      messageInputRef.current.value = '';
    }
  };

  const groupDetails = async () => {
    getGroupInfo();
    let resourceGroupChatQuery = query(
      collection(fireStore, `chat`),
      where("resourceGroupId", "==", params.id),
      where("type", "==", "resourceGroup")
    );
    let result = await getDataFromFireStore(resourceGroupChatQuery);
    if (result?.length > 0) {
      setGroupInfoOfFirebase(result[0]);
    }
  };

  useEffect(() => {
    if (groupInfoOfFirebase !== null) {
      resetFields();
      setTimeout(() => {
        attachFirebaseRealTimeListenerForGroupMessages(
          null,
          groupInfoOfFirebase?.id
        );
      }, 850);
      scrollToBottom(chatRef);
      setTimeout(() => {
        scrollToBottom(chatRef);
        setScollbarMounted(true);
      }, 500);
    }
  }, [groupInfoOfFirebase]);
  useEffect(() => {
    if (scrollbarMounted) {
      scrollToBottom(chatRef);
    }
  }, [chatMessages, scrollbarMounted]);

  useEffect(() => {
    groupDetails();
    getWorkspacesForDropdown();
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
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  return (
    <>
      <div className={`${global.scrollbarNone} overflow-y-auto`} style={{ height: "50vh", }}>
        <MessagesContentView
          checkIsFileAttached={uploadAttachments?.length > 0 ? true : false}
          selectedOption={'message'}
          messages={chatMessages}
          hasMoreMessages={hasMoreInboxItems}
          isMessagesExist={isChat}
          messagesRef={chatRef}
          user={user}
          disableFormIfSubmit={disableFormIfSubmit}
          onLikePress={onLikePress}
          onReplyEditPress={onReplyEditPress}
          onMessageDelete={onMessageDelete}
          onAddToTaskPress={onAddToTaskPress}
          realtimeListenerReference={
            attachFirebaseRealTimeListenerForGroupMessages
          }
        />
      </div>
      <Row>
        <Col className={Styles.chatReplyWrapper}>
          {showEmojiPicker && (
            <div ref={emojiPickerRef} className={Styles.emojiPicker}>
              <EmojiPicker
                onEmojiClick={(emoji) => {
                    if (messageInputRef.current) {
                      messageInputRef.current.value = messageInputRef.current.value + emoji?.emoji
                    }
                  }
                }
              />
            </div>
          )}
          {uploadAttachments ? (
            <div
              style={{
                position: "absolute",
                bottom: "64px",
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
          )}
          <form onSubmit={submitHandler} className={`${Styles.chatReply}`}>
          {
             (preferenceEditReplyMessage !== 'edit' ||  (preferenceEditReplyMessage === 'edit' && 
             (uploadAttachments?.length > 0 || uploadedAttachments?.length > 0))) &&            
             <MessageSelectedView
              getFilesAttachments={
                uploadAttachments?.length > 0 ? uploadAttachments : uploadedAttachments
              }
              msgSendingSignal={disableFormIfSubmit}
              uploadFilesPathway={uploadFilesPathway}
              selectedMessage={selectedMessage}
              preferenceEditReplyMessage={preferenceEditReplyMessage}
              setPreferenceEditReplyMessage={setPreferenceEditReplyMessage}
              setSelectedMessage={setSelectedMessage}
              setInputTextOfMessage={messageInputRef.current}
              setUploadAttachments={setUploadAttachments}
              setUploadedAttachments={setUploadedAttachments}
              setUploadFilesPathway={setUploadFilesPathway}
            />
          }
            <div className={Styles.alignTheChatReplyBarAndButton}>
              <div className={`${Styles.chatReplyBar} ${selectedMessage && "mt-0"}`}>
                <div className={Styles.plusIconForAddingFile}>
                  <span className="cursor-pointer">
                    <Dropdown placement="top">
                      <Dropdown.Toggle variant="Info" className="px-0">
                        <FiPlus className={Styles.plusIcon} />
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                      <Dropdown.Item
                          onClick={() => setShowUploadModal(true)}
                        >
                          Upload file to chat
                        </Dropdown.Item>
                        <Dropdown.Item onClick={() => setToggleUploadFilesToSpace(true)}>
                          Upload file to space
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </span>
                </div>
                <textarea
                  ref={(input) => (messageInputRef.current = input)}
                  onChange={(e) => messageInputRef.current.value = e.target.value}
                  placeholder="Type Something Here"
                  onKeyDown={(event) => handleKeyDown(event)}
                />
                <AttachmentMenu
                  menuToggle={(uploadType,uploadMedia) => {
                    if(uploadType == 'audio' && uploadFilesPathway !== 'audio'){
                      setUploadAttachments((previousUploadAttachments)=> [...previousUploadAttachments,...[uploadMedia]]);
                      setUploadFilesPathway(uploadType);
                    } else if(uploadType == 'video') {
                      setToggleRecordVideoPopUp(!toggleRecordVideoPopUp);
                    }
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
                className={`${Styles.sendBtn} ${selectedMessage && "mt-0"} ${disableFormIfSubmit ? Styles.disabledButton : ""
                  }`}
                type="submit"
                disabled={disableFormIfSubmit}
              >
                <RiSendPlane2Line />
              </button>
            </div>
          </form>
        </Col>
      </Row>
      <UploadFileToSpaceModal
        show={toggleUploadFilesToSpace}
        setShow={setToggleUploadFilesToSpace}
        varient="messagesScreenFileUploader"
      />
      <CreateVideoModal 
       show={toggleRecordVideoPopUp}
       onHide={()=> setToggleRecordVideoPopUp(false)}
       title={"Record Video"}
       onStop={(assetType, mediaAsset) => {
         if(assetType == 'video'){
          setUploadAttachments((previousUploadAttachments)=> [...previousUploadAttachments,...[mediaAsset]]);
          setUploadFilesPathway(assetType);
         }
       }}
      />
    </>
  );
};

export default MessageScreen;