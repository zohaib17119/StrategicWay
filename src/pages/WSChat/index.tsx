import React, { lazy, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
const ConfirmationModal = lazy(() => import("src/components/Modals/ConfirmationModal"));
import CreateSubSpaceModal from "./components/CreateSubSpaceModal";
import InboxInfo from "./components/WsChatUserProfile";
import { RootState, useAppSelector } from "src/store";
import { useInboxChat } from "src/hooks/form/useInboxChat";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import WSMessagesContentView from "./components/WSMessagesContentView";
import {
  scrollToBottom,
} from "src/business/Chat";
import Styles from "./styles.module.scss";
import { InputBox } from "./components/inputBox";
// updated wschat code 
import { IDirectChatHandleEditMessagePayload, ISubSpaceChatList, IWSChatHandleEditMessagePayload, IWSChatReplyMessageReference, IWSMessage, IWSMessagesList } from "src/types/chat";
import { useDispatch, useSelector } from "react-redux";
import { useMessages } from "src/hooks/form/useMessages";
import { IWsChatParticipants } from "src/types/workspace";
import { useAuth } from "src/hooks/useAuth";
import EditMessageModal from "./components/WSChatMessage/EditMessageModal";
import { updateMessagesToWsChat } from "src/store/apps/chat";

const Message = () => {

  const {
    WSMsgSendHandler
  } = useInboxChat();


  const location = useLocation();
  const params = useParams();
  const chatRef = useRef(null);
  const messageInputRef = useRef(null);
  const inputContainer = useRef(null);
  const navigate = useNavigate();
  let unsubscribe: any;

  const [selectedOption, setSelectedOption] = useState("message");
  const [toggleAddTeamMember, setToggleAddTeamMember] = useState(false);
  const [toggleConfirmation, setToggleConfirmation] = useState(false);
  const [toggleConfirmationPreference, setToggleConfirmationPreference] =
    useState(null);
  const [showSubSpaceModal, setShowSubSpaceModal] = useState(false);
  const [subSpaces, setSubSpaces] = useState<ISubSpaceChatList[]>([]);
  const [chatInboxInfo, setChatInboxInfo] = useState(location?.state?.info);
  const [currentInboxUser, setCurrentInboxUser] = useState(null);
  const [editMessage, setEditMessage] = useState<IWSChatHandleEditMessagePayload | null>(null)
  const [editClicked, setEditClicked] = useState<String | null>(null)

  const [chatMessages, setChatMessages] = useState([]);
  const [chatMateId, setChatMateId] = useState("")
  const [workspaceMembers, setworkspaceMembers] = useState(null)
  const [workspaceImg, setworkspaceImg] = useState("")
  const [searchMember, setSearchMember] = useState("")
  const [totalMessages, setTotalMessages] = useState(0);
  const resendPayloadsRef = useRef(new Map<string, any>());
  const dispatch = useDispatch();

  const [replyMessage, setReplyMessage] = useState<IWSChatReplyMessageReference | null>(null)
  const { getCurrentChatWorkspaceById } = useWorkspace();

  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const { user } = useAuth();

  // updated wschat code
  const currentUserId = user?._id
  const businessId = user?.businessId
  const chatId: string = params?.id
  const workspaceId: string = params?.id

  const currentChatWSData = useAppSelector((state) => state.Workspace.currentChatWSData)
  const currentChatWSDataLoadingStatus = useAppSelector((state) => state.Workspace.currentChatWSDataLoadingStatus)
  const [WsParticipants, setWsParticipants] = useState<IWsChatParticipants[]>([]);
  const [WsName, setWsName] = useState<string>('');
  const [WsPhotoUri, setWsPhotoUri] = useState<string>('');
  const [searchedMessage, setSearchedMessage] = useState<IWSMessage | null>(null)


  const handleNewSubSpace = () => {
    setShowSubSpaceModal(!showSubSpaceModal);
  };
  const toggleMembersAccordian = () => {
    if (selectedOption == "message") {
      setSelectedOption("teamMember");
    } else {
      setSelectedOption("message");
    }
  };
  const handleAddTeamMemberClick = () => {
    setToggleAddTeamMember(!toggleAddTeamMember);
  };
  const {
    setWsChatUnSeenMessageCountZero,
    setUpdateWsLastSeenAt,
    handleEditWSMessageText,
    WsChatLastSeenSetHandler
  } = useMessages(currentUserId);

  const onReplyEditPress = (selectedMessage, selectionType) => {
    if (selectionType == "edit") {
      messageInputRef.current.value = selectedMessage?.text;
      messageInputRef?.current?.focus();
    }
  };

  const toggleConfirmationPopup = () => {
    setToggleConfirmation(!toggleConfirmation);
  };

  const setConfirmationPopupPrescribe = (
    confirmationPopupFor,
  ) => {
    const preferences = {
      type: confirmationPopupFor,
    };
    setToggleConfirmationPreference(preferences);
  };
  const resetFields = () => {
    setSelectedOption("message");
    setCurrentInboxUser(null);
    setChatMessages([]);
    if (messageInputRef.current) {
      messageInputRef.current.value = '';
    }
    setTotalMessages(0);
  };


  useEffect(() => {
    resetFields();
    setChatInboxInfo(location?.state?.info);
    setTimeout(() => {

      setTimeout(() => {
        scrollToBottom(chatRef);
      }, 500);
    }, 850);
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [params?.id]);

  useEffect(() => {
    autoResize();
    inputContainerResize();
  }), [];

  const autoResize = () => {
    const textarea = messageInputRef.current;
    if (textarea) {
      textarea.style.height = '40px';
      const newHeight = textarea.scrollHeight;
      textarea.style.height = newHeight + 'px';
    }
  };
  const inputContainerResize = () => {
    const inputField = inputContainer.current;
    if (inputField) {
      inputField.style.height = 'auto';
      inputField.style.height = inputField.scrollHeight + 'px';
    }
  };

  useEffect(() => {
    if (totalMessages == 0) {
      setTotalMessages(Object.keys(chatMessages).reduce((acc, date) => acc + chatMessages[date].length, 0))
    }
  }, [chatMessages])



  // code is commented do not remove this code ------------**********
      // code is commented do not remove this code ------------**********
  useEffect(() => {
  if (!chatId) return;

  // User opened a chat screen
  setWsChatUnSeenMessageCountZero(chatId);
  setUpdateWsLastSeenAt(chatId);
  WsChatLastSeenSetHandler(currentUserId, businessId, chatId, true);

  // When tab closes / reload
  const handleBeforeUnload = () => {
    setUpdateWsLastSeenAt(chatId);
    WsChatLastSeenSetHandler(currentUserId, businessId, chatId, false);
  };
  
  const handleVisibilityChange = () => {
    if (document.visibilityState === "hidden") {
      setUpdateWsLastSeenAt(chatId);
      WsChatLastSeenSetHandler(currentUserId, businessId, chatId, false);
    } else if (document.visibilityState === "visible") {
      setUpdateWsLastSeenAt(chatId);
      WsChatLastSeenSetHandler(currentUserId, businessId, chatId, true);
    }
  };
  
  // When window loses focus
  const handleBlur = () => {
    setUpdateWsLastSeenAt(chatId);
    WsChatLastSeenSetHandler(currentUserId, businessId, chatId, false);
  };
  
  // Add listeners
  window.addEventListener("beforeunload", handleBeforeUnload);
  document.addEventListener("visibilitychange", handleVisibilityChange);
  window.addEventListener("blur", handleBlur);
  
  // Cleanup when component unmounts OR chatId changes
  return () => {
    setUpdateWsLastSeenAt(chatId);
    WsChatLastSeenSetHandler(currentUserId, businessId, chatId, false);

    window.removeEventListener("beforeunload", handleBeforeUnload);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    window.removeEventListener("blur", handleBlur);
  };
}, [chatId]);

  useEffect(() => {
    const handleUnload = () => {
      setUpdateWsLastSeenAt(chatId);
      WsChatLastSeenSetHandler(currentUserId, businessId, chatId, false);
    };

    window.addEventListener("beforeunload", handleUnload);

    return () => {
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, []);
  const onPressSearchMessage = useCallback((searchedMessageprop: IWSMessage) => {
    setSearchedMessage(searchedMessageprop)
  }, []);

  const registerQueuedMessage = useCallback((queued: any) => {
    if (queued?.clientMessageId) {
      resendPayloadsRef.current.set(queued.clientMessageId, queued);
    }
  }, []);

  const handleMessageSent = useCallback((messageId: string) => {
    resendPayloadsRef.current.delete(messageId);
  }, []);

  const handleResendMessage = useCallback(async (message: IWSMessage) => {
    const queued = resendPayloadsRef.current.get(message.id);
    if (!queued) return;
    const resendAt = Date.now();
    dispatch(updateMessagesToWsChat({
      chatId: message.chatId,
      latestMessage: { ...message, createdAt: resendAt, updatedAt: resendAt, localStatus: "pending" }
    }));
    try {
      const sentMessage = await WSMsgSendHandler(
        queued.storedMessage,
        queued.uploadAttachments,
        queued.currentUserId,
        queued.chatMateId,
        queued.chatId,
        queued.businessId,
        queued.replyMessage,
        queued.videoAttachments,
        queued.audioAttachments,
        queued.fileAttachments,
        queued.clientMessageId,
        queued.clientOrder,
        resendAt
      );
      const finalMessage = sentMessage
        ? { ...sentMessage, localStatus: "sent" }
        : { ...message, createdAt: resendAt, updatedAt: resendAt, localStatus: "sent" };
      dispatch(updateMessagesToWsChat({
        chatId: message.chatId,
        latestMessage: finalMessage
      }));
      resendPayloadsRef.current.delete(message.id);
    } catch (error) {
      dispatch(updateMessagesToWsChat({
        chatId: message.chatId,
        latestMessage: { ...message, createdAt: resendAt, updatedAt: resendAt, localStatus: "failed" }
      }));
    }
  }, [WSMsgSendHandler, dispatch]);

  useEffect(() => {

    if (!currentChatWSData) return

    // getWs-name
    const participants = currentChatWSData.participants
    const WsName = currentChatWSData.name

    setWsParticipants(participants || [])
    setWsName(WsName || '')
    setWsPhotoUri(currentChatWSData.photoUri || '')

  }, [currentChatWSData])

  const wsParticipantIds = useMemo(
    () => (WsParticipants ?? []).map(p => p?._id).filter(Boolean) as string[],
    [WsParticipants]
  );


  const {
    emptyWSChatMessageReference,
    fetchWSAllSPByWSId,
    handleDeleteWSMessage,
    setWSTyping,
  } = useMessages(currentUserId)

  const setTypingStatus = useCallback((isTyping : boolean)=>{
    if (!chatId || !currentUserId) return;
    setWSTyping(chatId,currentUserId,isTyping)
  },[chatId, currentUserId, setWSTyping])

  const setWSMessageChatMessageReference = (replyMessageRef: IWSChatReplyMessageReference | null) => {
    if (!replyMessageRef) {
      setReplyMessage(null)
    } else {

      const messageReference = {
        senderId: replyMessageRef.senderId,
        text: replyMessageRef.text,
        msgCreatedAtTime: replyMessageRef.msgCreatedAtTime,
        attachments: replyMessageRef.attachments,
        chatId: replyMessageRef.chatId,
        messageId: replyMessageRef.messageId,
      }

      setReplyMessage(messageReference)

    }
  }
  useEffect(() => {
    getCurrentChatWorkspaceById(workspaceId)
  }, [workspaceId])


  useEffect(() => {
    if (!workspace) return;

    const workspaceMembers = workspace?.workspacesession?.participants || [];
    setworkspaceMembers(workspaceMembers);
    setworkspaceImg(workspace?.photoUri || "");
    setCurrentInboxUser(workspace);

  }, [workspaceId, workspace]);


  useEffect(() => {
    if (location.state?.currentDirectChat) {
      const currentDirectChat: IWSMessagesList = location.state?.currentDirectChat
      const chatMateId = currentDirectChat.participants.find((elem: string) => elem != currentUserId)
      setChatMateId(chatMateId)
    }
  }, [location.state?.currentDirectChat])

  // get subspaces of the workspace
  useEffect(() => {

    if (!workspaceId) return

    fetchWSAllSPByWSId(workspaceId, currentUserId)
      .then((subspaces) => {
        setSubSpaces(subspaces)
      })
      .catch((err) => {
        setSubSpaces([])
        console.log(err, "err")
      })

  }, [workspaceId])

  const handleRedirectToSubSpace = useCallback((subSpace: ISubSpaceChatList) => {
    navigate(`subspaces/${subSpace.id}`, {
      state: {
        info: currentInboxUser,
        currentSubSpace: subSpace,
        workspaceId: workspaceId
      },
    });

  }, [workspaceId]);

  const handleDeleteMessage = (messageId: string) => {

    handleDeleteWSMessage(workspaceId, messageId)

  }

  if (!currentChatWSData) {
    return <>ok</>
  }


  return (
    <>
      <div className={Styles.WSChatMainWrapper}>
        <div className={Styles.WSChatHeading}>Messages</div>
        <InboxInfo
          isWsDatafetching={currentChatWSDataLoadingStatus}
          wsParticipants={WsParticipants}
          wsName={WsName}
          WsPhotoUri={WsPhotoUri}
          toggleMembersAccordian={toggleMembersAccordian}

          info={chatInboxInfo}
          user={currentInboxUser}
          isGroupAdmin={false}
          handleNewSubSpace={handleNewSubSpace}
          handleAddTeamMemberClick={handleAddTeamMemberClick}
          handleRemoveSubspace={() => {
            toggleConfirmationPopup();
            setConfirmationPopupPrescribe("deleteSubspace");
          }}
          onPressSearchMessage={onPressSearchMessage}
          handleSearchAction={onReplyEditPress}
          workspaceImg={workspaceImg}
          workspaceMembers={workspaceMembers}
          selectedOption={selectedOption}
          searchMemeber={setSearchMember}
          subSpaces={subSpaces}
          handleRedirectToSubSpace={handleRedirectToSubSpace}
        />
      </div>
      <WSMessagesContentView
        chatId={chatId}
        checkIsFileAttached={false}
        info={chatInboxInfo}
        selectedOption={selectedOption}
        messages={chatMessages}
        messagesRef={chatRef}
        toggleConfirmationPopup={toggleConfirmationPopup}
        setWSMessageChatMessageReference={setWSMessageChatMessageReference}
        searchMemeber={searchMember}
        wsParticipants={WsParticipants}
        handleDeleteMessage={handleDeleteMessage}
        setEditMessage={setEditMessage}
        workspaceId={workspaceId}
        searchedMessage={searchedMessage}
        setEditClicked={setEditClicked}
        setSearchedMessage={setSearchedMessage}
        onResendMessage={handleResendMessage}
      />
      <div>
        <InputBox
          chatId={chatId}
          chatMateId={chatMateId}
          currentUserId={currentUserId}
          wsParticipantIds={wsParticipantIds}
          businessId={businessId}
          emptyDirectMessageChatMessageReference={emptyWSChatMessageReference}
          directMsgSendHandler={WSMsgSendHandler}
          replyMessage={replyMessage}
          currentUserName=""
          setReplyMessage={setReplyMessage}
          selectedOption={selectedOption}
          editClicked={editClicked}
          setTypingStatus={setTypingStatus}
          onRegisterQueuedMessage={registerQueuedMessage}
          onMessageSent={handleMessageSent}
        />
      </div>


      {showSubSpaceModal &&
        <CreateSubSpaceModal
          show={showSubSpaceModal}
          setShow={setShowSubSpaceModal}
          workspaceId={workspaceId}
        />
      }

      <ConfirmationModal
        show={toggleConfirmation}
        onHide={toggleConfirmationPopup}
        okLabel={"OK"}
        cancelLabel={"Cancel"}
        title={"Confirmation!"}
        confirmation={
          toggleConfirmationPreference?.type == "subspace"
            ? "Are you sure you want to remove this member?"
            : toggleConfirmationPreference?.type == "deleteSubspace"
              ? "Are you sure you want to remove this subspace?"
              : ""
        }
        cancel={toggleConfirmationPopup}
      />
      <EditMessageModal
        editMessage={editMessage}
        setEditMessage={setEditMessage}
        handleEditWSMessageText={handleEditWSMessageText}
      />
    </>
  );
};

export default React.memo(Message);
