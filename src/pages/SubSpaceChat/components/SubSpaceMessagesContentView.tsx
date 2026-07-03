import React, { useEffect, useRef, useState } from 'react';
import { Row } from 'react-bootstrap';
import moment from 'moment';
import InfiniteScroll from 'react-infinite-scroll-component';
import SkeletonLoading from 'src/components/SkeletonLoading';
import ChatsSkeletonLoader from 'src/components/SkeltonLoaders/DirectMessagesAndSpacesLoader';

import SpaceMemberView from './SpacesMemberView';
import Styles from '../styles.module.scss';
import { useSelector } from 'react-redux';
import { RootState } from 'src/store';
import { ISubSpaceChatList, ISubSpaceMessage } from 'src/types/chat';
import { useMessages } from 'src/hooks/form/useMessages';
import SubSpaceChatMessage from './SubSpaceChatMessage';
import { FirebaseServiceInstance } from 'src/Services/firebase.service';
import { sortBy, uniqBy } from 'lodash'
import { QueryDocumentSnapshot } from 'firebase/firestore';
import { ISubspaceParticipant } from 'src/types/inboxChat';
import MessageSkeleton from 'src/pages/DirectMessage/components/DirectChatSearchComponent/MessageSkeleton';
import { useAuth } from 'src/hooks/useAuth';
import RenderAvatar from 'src/components/common/RenderAvatar';
import { FileStorage } from 'src/Services/FileStorage.service';
import typingIndicator from 'src/assets/typingIndicate.gif';
import { SearchModeComponent } from './SearchModeComponent';


const formatMessageDate = (createdAt) => {
  if (!createdAt) return '';
  const date = moment(createdAt);
  if (!date.isValid()) return '';
  const formattedDate = date.format('YYYY-MM-DD');
  const todayDate = moment().format('YYYY-MM-DD');

  return formattedDate === todayDate
    ? 'Today'
    : date.format('MMM DD, YYYY');
};

interface IMessagesContentViewProps {
  spaceMembers: ISubspaceParticipant[];
  businessId: string;
  subspaceId: string;
  workspaceId: string;

  selectedOption?: string;
  messages?: any[];
  totalMessages?: any;
  hasMoreMessages?: boolean;
  isMessagesExist?: boolean;
  messagesRef?: any;
  realtimeListenerReference?: any;
  user?: any;
  unReadMessageCount?: any;
  setUnReadMessageCount?: any;
  status?: any;
  disableFormIfSubmit?: boolean;
  onLikePress?: Function;
  onReplyEditPress?: Function;
  handleDelete?: any;
  currentSpaceInfo?: any;
  toggleConfirmationPopup?: Function;
  onAddToTaskPress?: Function;
  setConfirmationPopupPrescribe?: any;
  info?: any;
  checkIsFileAttached?: boolean;
  setWSMessageChatMessageReference: Function;
  searcMemeber: string;
  searchedMessage: any,
  setSearchedMessage: any,
  setEditClicked: any,
  setEditMessage: any,
  optimisticMessages?: ISubSpaceMessage[],
}
const MessagesContentView = ({
  spaceMembers,
  businessId,
  workspaceId,
  subspaceId,


  searcMemeber,
  selectedOption,
  messages,
  totalMessages,
  hasMoreMessages,
  isMessagesExist,
  messagesRef,
  realtimeListenerReference,
  user,
  unReadMessageCount,
  setUnReadMessageCount,
  status,
  disableFormIfSubmit,
  onReplyEditPress,
  handleDelete,
  currentSpaceInfo,
  toggleConfirmationPopup,
  onAddToTaskPress,
  setConfirmationPopupPrescribe,
  info,
  checkIsFileAttached,
  setWSMessageChatMessageReference,
  searchedMessage,
  setSearchedMessage,
  setEditClicked,
  setEditMessage,
  optimisticMessages = []

}: IMessagesContentViewProps) => {

  const { collection, firestore, onSnapshot, where, orderBy, query, limit, getDocs, startAfter } = FirebaseServiceInstance

  const currentUserId = user._id;
  const {
    addEmojiReactionOnSPMsg,
    removeEmojiReactionOnSPMsg,
    listenSubSpaceTypingUsers,
    listenToSubSpaceLastSeen
  } = useMessages(currentUserId);
  const shouldFetchMoreMessages = useRef(true);
  const limitToFetch = 20;

  const lastDocRef = useRef<QueryDocumentSnapshot | null>(null);

  const supSpaceMessagesPath = `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}/subspace-chat-messages`
  const spMessagesRef = collection(firestore, supSpaceMessagesPath);

  const isFetching = useRef(false);
  const [spMessage, setSPMessages] = useState<ISubSpaceMessage[]>([])
  const [isSearchModeOn, setIsSearchOnMode] = useState(false);
  const [searchedMessageData, setSearchedMessageData] = useState<any | null>(null);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [subspaceLastSeen, setSubspaceLastSeen] = useState<any[]>([]);

  const getMergedMessages = () => {
    const all = [...spMessage, ...optimisticMessages];
    return sortBy(uniqBy(all, 'id'), 'createdAt');
  };
  // 1) Initial fetch
  const chatId = subspaceId
  const getInitialWMessages = async () => {

    const initialQuery = query(
      spMessagesRef,
      orderBy('createdAt', 'desc'),
      limit(limitToFetch)
    );


    const querySnapshot = await getDocs(initialQuery);
    const initialMessages = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as ISubSpaceMessage[];

    // If fewer docs than limit, no more older messages
    if (initialMessages.length < limitToFetch) {
      shouldFetchMoreMessages.current = false;
    }

    // Store the doc snapshot of the oldest message in this batch
    if (querySnapshot.docs.length > 0) {
      lastDocRef.current = querySnapshot.docs[querySnapshot.docs.length - 1];
    }

    setSPMessages(initialMessages);
  };

  // 2) Load older messages
  const loadPreviousMessages = async () => {

    if (!shouldFetchMoreMessages.current) return;
    if (isFetching.current) return;

    try {
      isFetching.current = true;

      // Base query
      const baseQuery = query(spMessagesRef, orderBy('createdAt', 'desc'));

      let paginatedQuery;
      if (lastDocRef.current) {
        // Start after the oldest doc we have
        paginatedQuery = query(
          baseQuery,
          startAfter(lastDocRef.current),
          limit(limitToFetch)
        );
      } else {
        // First load - technically we already do an initial fetch, so
        // we may not even need this else, but let's keep it for safety
        paginatedQuery = query(baseQuery, limit(limitToFetch));
      }

      const querySnapshot = await getDocs(paginatedQuery);
      const olderMessages = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data() as ISubSpaceMessage,
      })) as ISubSpaceMessage[];

      // If fewer docs returned, we might be at the end
      if (olderMessages.length < limitToFetch) {
        shouldFetchMoreMessages.current = false;
      }

      // Update lastDocRef to the last doc in this new batch
      if (querySnapshot.docs.length > 0) {
        lastDocRef.current =
          querySnapshot.docs[querySnapshot.docs.length - 1];
      }

      // 3) Because you have them in descending order, and you want older
      //    messages appended to "the end" (so they appear above when scrolled up):
      setSPMessages((prev) => {
        const allMessages = [...prev, ...olderMessages];
        return sortBy(uniqBy(allMessages, 'id'), 'createdAt');
      });

    } catch (error) {
      console.error('Error loading older messages:', error);
    } finally {
      isFetching.current = false;
    }
  };
  useEffect(() => {

    if (!searchedMessage) {

      return
    }
    // check if the message is searched
    console.log("searchedMessage", searchedMessage)
    const isMessageRendered = getMergedMessages().some((msg) => msg.id === searchedMessage?.document?.id);
    if (isMessageRendered) {
      const messageElement = document.getElementById(`messageId::${searchedMessage?.document?.id}`);
      if (messageElement) {
        messageElement.classList.add(Styles.SearchedMessage);
        messageElement.scrollIntoView({ behavior: "smooth", block: "end", })
        const timer = setTimeout(() => {
          messageElement.classList.remove(Styles.SearchedMessage);
          setSearchedMessage(null)
        }, 6000);
        return () => clearTimeout(timer);
      }
    } else {
      setSearchedMessageData(searchedMessage)
      setIsSearchOnMode(true)
      setSearchedMessage(null)
    }

  }, [searchedMessage, spMessage, optimisticMessages])

  useEffect(() => {
    if (!subspaceId) return;

    // Initial fetch
    getInitialWMessages();

    // Listen to workspace-chats for new "lastSentMessage"
    const subspaceRef = collection(firestore, `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces`);

    const chatQuery = query(
      subspaceRef,
      where('id', '==', subspaceId),
      limit(1)
    );


    const unsubscribe = onSnapshot(chatQuery, (querySnapshot) => {
      querySnapshot.forEach((doc) => {
        const latestMessageList = {
          id: doc.id,
          ...doc.data(),
        } as ISubSpaceChatList;
        const latestMessage = latestMessageList.lastSentMessage as ISubSpaceMessage;
        if (!latestMessage) return;
        setSearchedMessageData((prev) => prev ? null : prev)
        setIsSearchOnMode((prev) => prev ? false : prev)
        setSPMessages((prev) => {
          const withoutOldCopy = prev.filter((msg) => msg.id !== latestMessage.id);
          const allMessages = [...withoutOldCopy, latestMessage];
          const uniqueSorted = sortBy(uniqBy(allMessages, 'id'), 'createdAt');
          return uniqueSorted;
        });

      });
    });



    return () => unsubscribe();
  }, [subspaceId, workspaceId]);

  useEffect(() => {
    if (!workspaceId || !subspaceId) return;
    const unsub = listenSubSpaceTypingUsers(workspaceId, subspaceId, currentUserId, (users) => {
      setTypingUsers(users);
    });
    return () => {
      unsub();
    };
  }, [workspaceId, subspaceId, currentUserId]);

  useEffect(() => {
    if (!workspaceId || !subspaceId) return;
    const unsub = listenToSubSpaceLastSeen(businessId, workspaceId, subspaceId, (users) => {
      setSubspaceLastSeen(users);
    });
    return () => {
      unsub();
    };
  }, [businessId, workspaceId, subspaceId]);

  useEffect(() => {
    if (!typingUsers?.length) return;
    const container = document.getElementById('containerElement');
    if (!container) return;
    const difference = container.scrollHeight - container.scrollTop;
    if (difference <= 1000) {
      const typingElement = document.getElementById(`typingIndicator`);
      if (typingElement) {
        typingElement.scrollIntoView({ block: "end" });
      }
    }
  }, [typingUsers]);
  if (isSearchModeOn && searchedMessageData) {
    return (
      <SearchModeComponent
        searchedMessage={searchedMessageData}
        currentUserId={currentUserId}
        chatId={chatId}
        addEmojiReactionOnSPMsg={addEmojiReactionOnSPMsg}
        removeEmojiReactionOnSPMsg={removeEmojiReactionOnSPMsg}
        setWSMessageChatMessageReference={setWSMessageChatMessageReference}
        wsParticipants={spaceMembers}
        handleDelete={handleDelete}
        setEditClicked={setEditClicked}
      />
    );
  }
  const displayMessages = getMergedMessages();
  return selectedOption === 'message' ? (
    <div
      id="containerElement"
      style={{
        height:
          info === 'chat' && checkIsFileAttached
            ? '65vh'
            : info === 'chat' && !checkIsFileAttached
              ? '69vh'
              : info !== 'chat' && checkIsFileAttached
                ? '31vh'
                : info !== 'chat' && !checkIsFileAttached
                  ? '69vh'
                  : '',
        overflow: 'auto',
        display: 'flex',
        flexDirection: 'column-reverse',
        overflowAnchor: 'none',
      }}
      className={Styles.containerElement}
    >
      {!displayMessages.length ? <span className={Styles.noChatFoundMessage}>
        No chats were found
      </span> :
        <InfiniteScroll
          dataLength={displayMessages.length}
          next={loadPreviousMessages}
          style={{
            display: 'flex',
            flexDirection: 'column-reverse',
            scrollbarWidth: 'none',
          }} //To put endMessage and loader to the top.
          endMessage={
            Object.values(messages).flat().length >= 4 ? (
              <p className={Styles.loadingComMsg}>Yay! You have seen it all</p>
            ) : null
          }
          inverse={true}
          hasMore={shouldFetchMoreMessages.current}
          loader={
            Object.values(messages).flat().length >= 4 && (
              <p className={`${Styles.loadingMsg} text-center my-2`}>
                Loading ! Please wait...
              </p>
            )
          }
          className={`${Styles.messagesBody} scrollbar-none `}
          scrollableTarget="containerElement"
          >
          <div id={`typingIndicator`} className={`d-flex ${Styles.TypingIndicatorRow}`}>
            {typingUsers?.length > 0 && (
              <>
                {typingUsers?.map((item) => {
                  const typingPersonName = spaceMembers?.find((member) => member?._id == item)?.name || ''
                  return (
                    <RenderAvatar
                      image={FileStorage.userProfileGet(businessId, item)}
                      name={typingPersonName}
                      varaint="round"
                      size="x-small"
                    />
                  )
                })}
                <img className={Styles?.typingIndicater} src={typingIndicator} />
              </>
            )}
          </div>
          <SkeletonLoading
            loaded={true}
            loader={<ChatsSkeletonLoader />}
          >
            <Row
            >
              {displayMessages.length > 0 ? (
                displayMessages.map((msg: ISubSpaceMessage, index) => {
                  const dateToRender = formatMessageDate(msg.createdAt);
                  const prevDateToRender = formatMessageDate(displayMessages[displayMessages.indexOf(msg) - 1]?.createdAt);
                  const samesender =
                    displayMessages[index - 1]?.senderId === msg?.senderId &&
                    prevDateToRender === dateToRender;
                  const messageReaders = subspaceLastSeen
                    ?.filter((singleUser) => {
                      if (displayMessages?.length == index + 1) {
                        return singleUser?.isOnChatScreen || msg?.createdAt < singleUser?.lastSeenAt;
                      }
                      return displayMessages[index + 1]?.createdAt > singleUser?.lastSeenAt &&
                        msg?.createdAt < singleUser?.lastSeenAt &&
                        singleUser?.isOnChatScreen == false;
                    })
                    ?.map((readerUser) => {
                      const readerName = spaceMembers?.find((member) => member?._id == readerUser?.userId)?.name || '';
                      return { ...readerUser, userName: readerName };
                    });

                  return (
                    <React.Fragment key={msg.id}>
                      <div className={Styles.dateHeading}>
                        {prevDateToRender !== dateToRender ? dateToRender : ""}
                      </div>

                      <React.Fragment key={msg.id}>

                        {shouldFetchMoreMessages.current && index == 0 ?
                          <MessageSkeleton /> : null}
                        <SubSpaceChatMessage
                          senderId={msg.senderId}
                          businessId={msg.businessId}
                          recipientId={msg.recipientId}
                          wsParticipants={spaceMembers}
                          audioAttachments={msg?.audioAttachmentsData}
                          videoAttachments={msg?.videoAttachmentsData}
                          fileAttachments={msg?.fileAttachmentsData}
                          currentUserId={currentUserId}
                          emotionReactions={msg?.emotionReactions}
                          subspaceId={msg.subspaceId}
                          workspaceId={msg.workspaceId}
                          messageId={msg.id}
                          createdBy={msg.createdBy}
                          text={msg.text}
                          isDeleted={msg.isDeleted}
                          isEdited={msg.isEdited}
                          createdAt={msg.createdAt}
                          clientCreatedAt={msg.clientCreatedAt}
                          localStatus={msg.localStatus}
                          replyMessage={msg.replyMessage}
                          setWSMessageChatMessageReference={setWSMessageChatMessageReference}
                          addEmojiReactionOnSPMsg={addEmojiReactionOnSPMsg}
                          removeEmojiReactionOnSPMsg={removeEmojiReactionOnSPMsg}
                          handleDelete={handleDelete}
                          setEditClicked={setEditClicked}
                          setEditMessage={setEditMessage}
                          setSearchedMessage={setSearchedMessage}
                          samesender={samesender}
                          messageReaders={messageReaders}
                        />
                      </React.Fragment>
                    </React.Fragment>
                  )
                })
              ) : (
                <span className={Styles.noChatFoundMessage}>
                  No chats were found
                </span>
              )}
            </Row>

          </SkeletonLoading>
        </InfiniteScroll>}
    </div>
  ) :
    (
      <SpaceMemberView
        spaceMembers={spaceMembers}
        businessId={businessId}
        searcMemeberText={searcMemeber}
      />
    );
};

export default MessagesContentView;
