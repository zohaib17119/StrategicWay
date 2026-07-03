import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import DirectChatHeader from './components/DirectChatHeader';
import DirectMessagesContentView from './components/DirectMessagesContentView';
import { RootState, useAppSelector } from 'src/store';

import Styles from './styles.module.scss';
import { InputBox } from './components/InputBox';
import { IDirectChatHandleEditMessagePayload, IDirectMessage, IDirectMessagesList } from 'src/types/chat';
import { useMessages } from 'src/hooks/form/useMessages';
import EditMessageModal from './components/EditMessageModal';
import { useAuth } from 'src/hooks/useAuth';
import { useDispatch } from 'react-redux';
import { updateMessagesToDirectChat } from 'src/store/apps/chat';

const Message = () => {

  const location = useLocation();
  const params = useParams();
  const chatId: string = params?.id;

  const [editMessage, setEditMessage] = useState<IDirectChatHandleEditMessagePayload | null>(null)
  const [editClicked, setEditClicked] = useState<String | null>(null)
  const [searchedMessage, setSearchedMessage] = useState<IDirectMessage | null>(null)
  const { user: currentUser } = useAuth()
  const businessId: string = currentUser.businessId
  const resendPayloadsRef = useRef(new Map<string, any>());
  const dispatch = useDispatch();


  const currentChatListData = useAppSelector(
    (state: RootState) => state.Chat.directConversationSideBar.find(chat => chat.id === params?.id)
  ) as IDirectMessagesList;


  const {
    emptyDirectMessageChatMessageReference,
    setDirectChatUnSeenMessageCountZero,
    setUpdateLastSeenAt,
    handleEditDirectMessageText,
    handleDeleteDirectMessage,
    directMsgSendHandler,
    directChatLastSeenSetHandler,
    setDirectChatTyping
  } = useMessages(currentUser?._id);

  const chatMateId = useMemo(() => {
    if (location.state?.currentDirectChat?.participants) {
      return location.state.currentDirectChat.participants.find(
        (elem: string) => elem !== currentUser?._id
      );
    } else if (currentChatListData?.participants) {
      return currentChatListData.participants.find(
        (elem: string) => elem !== currentUser?._id
      );
    }
    return '';
  }, [location.state?.currentDirectChat, currentChatListData, currentUser?._id]);


  const setTypingStatus = useCallback((isTyping : boolean)=>{
    if (!chatId || !currentUser?._id) return;
    setDirectChatTyping(chatId,currentUser?._id,isTyping)
  },[chatId, currentUser?._id, setDirectChatTyping])
  const onPressSearchMessage = useCallback((searchedMessageprop: IDirectMessage) => {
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

  const handleResendMessage = useCallback(async (message: IDirectMessage) => {
    const queued = resendPayloadsRef.current.get(message.id);
    if (!queued) return;
    const resendAt = Date.now();
    dispatch(updateMessagesToDirectChat({
      chatId: message.chatId,
      latestMessage: { ...message, createdAt: resendAt, updatedAt: resendAt, localStatus: "pending" }
    }));
    try {
      const sentMessage = await directMsgSendHandler(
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
        `${currentUser?.firstName} has sent a message`,
        queued.clientMessageId,
        queued.clientOrder,
        resendAt
      );
      const finalMessage = sentMessage
        ? { ...sentMessage, localStatus: "sent" }
        : { ...message, createdAt: resendAt, updatedAt: resendAt, localStatus: "sent" };
      dispatch(updateMessagesToDirectChat({
        chatId: message.chatId,
        latestMessage: finalMessage
      }));
      resendPayloadsRef.current.delete(message.id);
    } catch (error) {
      dispatch(updateMessagesToDirectChat({
        chatId: message.chatId,
        latestMessage: { ...message, createdAt: resendAt, updatedAt: resendAt, localStatus: "failed" }
      }));
    }
  }, [directMsgSendHandler, dispatch, currentUser?.firstName]);

  const handleDeleteMessage = useCallback((messageId: string) => {
    handleDeleteDirectMessage(chatId, messageId);
  }, [chatId])

    
      //  newcode 
      useEffect(() => {
    if (!chatId) return;
    if (!chatId) return;
    setSearchedMessage(null)
    setDirectChatUnSeenMessageCountZero(chatId);
  
  // Chat open (initial join)
  directChatLastSeenSetHandler(
    currentUser?._id,
    businessId,
    chatId,
    true
  );

  const handleVisibilityChange = () => {
    if (document.visibilityState === "hidden") {
      // Tab leave / minimize
      setUpdateLastSeenAt(chatId);
      directChatLastSeenSetHandler(
        currentUser?._id,
        businessId,
        chatId,
        false
      );
    } else if (document.visibilityState === "visible") {
      // Tab wapas aaya
      directChatLastSeenSetHandler(
        currentUser?._id,
        businessId,
        chatId,
        true
      );
    }
  };

  const handleBeforeUnload = () => {
    setUpdateLastSeenAt(chatId);
    directChatLastSeenSetHandler(
      currentUser?._id,
      businessId,
      chatId,
      false
    );
  };

  document.addEventListener("visibilitychange", handleVisibilityChange);
  window.addEventListener("beforeunload", handleBeforeUnload);

  return () => {
    // Chat leave
    setUpdateLastSeenAt(chatId);
    directChatLastSeenSetHandler(
      currentUser?._id,
      businessId,
      chatId,
      false
    );
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    window.removeEventListener("beforeunload", handleBeforeUnload);
  };
}, [chatId]);

//  newcode 


  return (
    <>
      <div className={Styles.DirectChatMainWrapper}>
        <div className={Styles.DirectChatHeading}>Messages</div>
        <DirectChatHeader
          chatMateId={chatMateId}
          businessId={businessId}
          onPressSearchMessage={onPressSearchMessage}
        />
      </div>
      <div className={Styles.DirectChatsMessagesBoxWrapper}>
        <DirectMessagesContentView
        chatMateId={chatMateId}
          setCountZero={setDirectChatUnSeenMessageCountZero}
          chatId={chatId}
          searchedMessage={searchedMessage}
          setSearchedMessage={setSearchedMessage}
          handleDeleteMessage={handleDeleteMessage}
          setEditMessage={setEditMessage}
          setEditClicked={setEditClicked}
          onResendMessage={handleResendMessage}
        />
      </div>
      <div>
        <InputBox
          chatId={chatId}
          chatMateId={chatMateId}
          currentUserId={currentUser?._id}
          currentUserName={currentUser?.firstName}
          businessId={businessId}
          emptyDirectMessageChatMessageReference={emptyDirectMessageChatMessageReference}
          directMsgSendHandler={directMsgSendHandler}
          editClicked={editClicked}
          setTypingStatus={setTypingStatus}
          onRegisterQueuedMessage={registerQueuedMessage}
          onMessageSent={handleMessageSent}
        />
      </div>
      <EditMessageModal
        editMessage={editMessage}
        setEditMessage={setEditMessage}
        handleEditDirectMessageText={handleEditDirectMessageText}
      />
    </>
  );
};

export default React.memo(Message);
