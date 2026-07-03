import React, { useCallback, useEffect, useRef, useState } from 'react';
import moment from 'moment';
import _ from 'lodash';

import Styles from '../styles.module.scss';
import { useAppDispatch, useAppSelector } from 'src/store';
import { IDirectMessage } from 'src/types/chat';
import { useMessages } from 'src/hooks/form/useMessages';
import ChatMessage from './DirectChatMessage';
import { ChatMessagesFetchingStatus } from 'src/enums/messageEnum';
import MessageSkeleton from './DirectChatSearchComponent/MessageSkeleton';
import { RiArrowDownLine } from 'react-icons/ri';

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

const getMessageTimeValue = (msg?: IDirectMessage | null) => {
  if (!msg) return 0;
  const serverTime = toMillis(msg?.createdAt);
  if (typeof serverTime === "number" && serverTime > 0) return serverTime;
  const clientTime = toMillis((msg as any)?.clientCreatedAt);
  if (typeof clientTime === "number" && clientTime > 0) return clientTime;
  return 0;
};

const formatMessageDate = (createdAt) => {
  if (!createdAt) return '';
  const formattedDate = moment(createdAt).format('YYYY-MM-DD');
  const todayDate = moment().format('YYYY-MM-DD');
  return formattedDate === todayDate ? 'Today' : moment(createdAt).format('MMM DD, YYYY');
};

interface ISearchModeComponentProps {
  searchedMessage: IDirectMessage;
  currentUserId: string;
  chatId: string;
  clearSearch: Function;
  addEmojiReactionOnDirectMsg: Function;
  removeEmojiReactionOnDirectMsg: Function;
  setDirectMessageChatMessageReference: Function;
  handleDeleteMessage: Function;
  setEditMessage: Function;
  setEditClicked: Function;
}

export const SearchModeComponent = ({
  searchedMessage,
  currentUserId,
  chatId,
  addEmojiReactionOnDirectMsg,
  removeEmojiReactionOnDirectMsg,
  setDirectMessageChatMessageReference,
  handleDeleteMessage,
  setEditMessage,
  setEditClicked,
  clearSearch = () => {}
}: ISearchModeComponentProps) => {

  const { directChatLastSeenSetHandler, getDirectChatMessagesRange, getOlderDirectChatMessages, getNewerDirectChatMessages } = useMessages(null);
  const [fetchingSearched, setFetchingSearched] = useState(true);
  const [chatMessages, setChatMessages] = useState<IDirectMessage[]>([searchedMessage]);
  const [showOldMsgLoader, setShowOldMsgLoader] = useState(false);
  const [showNewMsgLoader, setShowNewMsgLoader] = useState(false);
  const [unSeenCount, setUnSeenCount] = useState(0);

  const dispatch = useAppDispatch();
  const listInnerRef = useRef<HTMLDivElement>(null);

  const isInitialMessagesFetched = useRef(false);
  const isFetchingOldMsgs = useRef(false);
  const isFetchingNewMsgs = useRef(false);
  const shouldFetchMoreOldMessages = useRef(true);
  const shouldFetchMoreNewMessages = useRef(true);
  const previousMessageFetchingStatus = useRef(ChatMessagesFetchingStatus.ToBeFetched);
  const newMessageFetchingStatus = useRef(ChatMessagesFetchingStatus.ToBeFetched);

  const userLastSeen = useAppSelector((state) => state.Chat.directChatLastSeenData[chatId]);
  const isUnreadExist = useAppSelector((state) => state.Chat?.directChatLastSeenData);

  const limitToFetch = 25;
  const newmsglimitToFetch = 25;

  useEffect(() => {
    if (!chatId) return;
    let totalcount = isUnreadExist[chatId];
    setUnSeenCount(totalcount ? totalcount?.unSeenCount : 0);
  }, [chatId, isUnreadExist]);

  // 🔹 Initial Load
  useEffect(() => {
    if (!searchedMessage && isInitialMessagesFetched.current) return;

    setFetchingSearched(true);
    getDirectChatMessagesRange(searchedMessage, 2)
      .then((messages) => {
        setChatMessages(_.sortBy(_.uniqBy([...messages], 'id'), (m) => {
          const createdAt = toMillis((m as any)?.createdAt);
          const clientCreatedAt = toMillis((m as any)?.clientCreatedAt);
          const order = (m as any)?.clientOrder;
          const baseTime = typeof createdAt === "number"
            ? createdAt
            : (typeof clientCreatedAt === "number" ? clientCreatedAt : 0);
          if (typeof order === "number" && baseTime) return baseTime + order / 1000;
          if (typeof createdAt === "number") return createdAt;
          if (typeof clientCreatedAt === "number") return clientCreatedAt;
          return 0;
        }));
        shouldFetchMoreOldMessages.current = true;
        setTimeout(() => setFetchingSearched(false), 1200);
      })
      .catch(console.error)
      .finally(() => {
        isInitialMessagesFetched.current = true;
        if (searchedMessage) {
          setUnSeenCount(0);
          directChatLastSeenSetHandler(currentUserId, searchedMessage?.businessId, chatId, false);
        }
      });
  }, [searchedMessage]);

  const loadOlderMessages = useCallback(async () => {
    if (
      isFetchingOldMsgs.current ||
      !shouldFetchMoreOldMessages.current ||
      !chatMessages.length ||
      !isInitialMessagesFetched.current ||
      previousMessageFetchingStatus.current === ChatMessagesFetchingStatus.FetchedAll
    ) return;

    const list = listInnerRef.current;
    if (!list) return;

    // 🔹 Save current position
    const prevScrollHeight = list.scrollHeight;
    const prevScrollTop = list.scrollTop;

    try {
      isFetchingOldMsgs.current = true;
      setShowOldMsgLoader(true);

      const olderFetchedMessages = await getOlderDirectChatMessages(chatMessages[0], limitToFetch);
      if (limitToFetch > olderFetchedMessages.length) shouldFetchMoreOldMessages.current = false;


      // // ✅ Restore scroll position instantly

      setTimeout(() => {
        setChatMessages((msgs) => _.sortBy(_.uniqBy([...olderFetchedMessages, ...msgs], 'id'), (m) => {
          const createdAt = toMillis((m as any)?.createdAt);
          const clientCreatedAt = toMillis((m as any)?.clientCreatedAt);
          const order = (m as any)?.clientOrder;
          const baseTime = typeof createdAt === "number"
            ? createdAt
            : (typeof clientCreatedAt === "number" ? clientCreatedAt : 0);
          if (typeof order === "number" && baseTime) return baseTime + order / 1000;
          if (typeof createdAt === "number") return createdAt;
          if (typeof clientCreatedAt === "number") return clientCreatedAt;
          return 0;
        }));

      // ✅ Restore scroll position instantly
      requestAnimationFrame(() => {
        if (listInnerRef.current) {
          listInnerRef.current.style.scrollBehavior = 'auto';
          const newScrollHeight = listInnerRef.current.scrollHeight;
          listInnerRef.current.scrollTop = newScrollHeight - (prevScrollHeight - prevScrollTop);
          requestAnimationFrame(() => {
            if (listInnerRef.current) listInnerRef.current.style.scrollBehavior = 'smooth';
          });
        }
      });
      }, 1000);
    } catch (err) {
      console.error('Error fetching older messages:', err);
    } finally {
      isFetchingOldMsgs.current = false;
      setShowOldMsgLoader(false);
    }
  }, [chatMessages, chatId, limitToFetch, getOlderDirectChatMessages]);

  // ✅ Fetch Newer Messages
  const fetchNewerMessages = useCallback(async () => {
    if (
      isFetchingNewMsgs.current ||
      !shouldFetchMoreNewMessages.current ||
      !chatMessages.length ||
      !isInitialMessagesFetched.current ||
      newMessageFetchingStatus.current === ChatMessagesFetchingStatus.FetchedAll
    ) return;

    const newlist = listInnerRef.current;
    if (!newlist) return;

    // 🔹 Save current position
    const prevScrollHeight = newlist.scrollHeight;
    const prevScrollTop = newlist.scrollTop;

    try {
      isFetchingNewMsgs.current = true;
      setShowNewMsgLoader(true);

      const newerFetchedMessages = await getNewerDirectChatMessages(chatMessages[chatMessages.length - 1], newmsglimitToFetch);
      if (newmsglimitToFetch > newerFetchedMessages.length) shouldFetchMoreNewMessages.current = false;
// new Code
setTimeout(() => {
      setChatMessages((msgs) => _.sortBy(_.uniqBy([...newerFetchedMessages, ...msgs], 'id'), (m) => {
        const createdAt = toMillis((m as any)?.createdAt);
        const clientCreatedAt = toMillis((m as any)?.clientCreatedAt);
        const order = (m as any)?.clientOrder;
        const baseTime = typeof createdAt === "number"
          ? createdAt
          : (typeof clientCreatedAt === "number" ? clientCreatedAt : 0);
        if (typeof order === "number" && baseTime) return baseTime + order / 1000;
        if (typeof createdAt === "number") return createdAt;
        if (typeof clientCreatedAt === "number") return clientCreatedAt;
        return 0;
      }));
      // ✅ Restore scroll position instantly
      requestAnimationFrame(() => {
        if (listInnerRef.current) {
          listInnerRef.current.style.scrollBehavior = 'auto';
          const newScrollHeight = listInnerRef.current.scrollHeight;
          listInnerRef.current.scrollTop = prevScrollTop;
          requestAnimationFrame(() => {
            if (listInnerRef.current) listInnerRef.current.style.scrollBehavior = 'smooth';
          });
        }
      });
      }, 700);
// new Code
    } catch (err) {
      console.error('Error fetching newer messages:', err);
    } finally {
      isFetchingNewMsgs.current = false;
      setShowNewMsgLoader(false)
    }
  }, [chatMessages, chatId, newmsglimitToFetch, getNewerDirectChatMessages]);

  // ✅ Scroll Event
  const handleScroll = useCallback((event: Event) => {
    const target = event.target as HTMLElement;
    const { scrollTop, scrollHeight, clientHeight } = target;

    if (!isInitialMessagesFetched.current) return;

    if (scrollTop == 0 && !isFetchingOldMsgs.current && !fetchingSearched) {
      loadOlderMessages();
    }

    if (scrollHeight - scrollTop - clientHeight <= 2 && !isFetchingNewMsgs.current && !fetchingSearched) {
      fetchNewerMessages();
    }
  }, [fetchingSearched, loadOlderMessages, fetchNewerMessages]);

  useEffect(() => {
    const el = listInnerRef.current;
    if (!el) return;
    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <>

      <div id="containerElement" className={`${Styles.DirectChatMessagesMainContainer} list`} ref={listInnerRef} style={{ scrollBehavior: 'smooth' }}>
    
   {shouldFetchMoreOldMessages.current &&
          <>
            <MessageSkeleton />
            <MessageSkeleton />
          </>
        }
        {chatMessages.length > 0 ? chatMessages.map((msg, index) => {
          const dateToRender = formatMessageDate(getMessageTimeValue(msg));
          const prevDate = formatMessageDate(getMessageTimeValue(chatMessages[index - 1]));
          const lastSeenDate = userLastSeen?.lastSeenAt ? new Date(userLastSeen?.lastSeenAt) : null;
          const msgCreatedAtTime = getMessageTimeValue(msg);
          const isUnread = lastSeenDate && new Date(msgCreatedAtTime) > lastSeenDate;
          const showUnreadDivider = isUnread && (index === 0 || new Date(getMessageTimeValue(chatMessages[index - 1])) <= lastSeenDate);

          return (
            <React.Fragment key={msg?.id}>
              {dateToRender && prevDate !== dateToRender && <div className={Styles.DirectChatMainDate}>{dateToRender}</div>}
              {showUnreadDivider && msg?.recipientId === currentUserId && <div className={Styles.DirectChatNewMessageNotification}>New</div>}
           <ChatMessage
                  senderId={msg?.senderId}
                  businessId={msg?.businessId}
                  recipientId={msg?.recipientId}
                  audioAttachments={msg?.audioAttachmentsData}
                  videoAttachments={msg?.videoAttachmentsData}
                  fileAttachments={msg?.fileAttachmentsData}
                  currentUserId={currentUserId}
                  emotionReactions={msg?.emotionReactions}
                  chatId={msg?.chatId}
                  messageId={msg?.id}
                  createdBy={msg?.createdBy}
                  text={msg?.text}
                  isDeleted={msg?.isDeleted}
                  addEmojiReactionOnDirectMsg={addEmojiReactionOnDirectMsg}
                  removeEmojiReactionOnDirectMsg={removeEmojiReactionOnDirectMsg}
                  createdAt={msg?.createdAt}
                  clientCreatedAt={msg?.clientCreatedAt}
                  localStatus={msg?.localStatus}
                  isTextEdited={msg?.isTextEdited}
                  replyMessage={msg?.replyMessage}
                  setDirectMessageChatMessageReference={setDirectMessageChatMessageReference}
                  handleDeleteMessage={handleDeleteMessage}
                  setEditMessage={setEditMessage}
                  setEditClicked={setEditClicked}
                  message={msg}
                />
            </React.Fragment>
          );
        }) : <div className={Styles.NoDirectMessageNotification}>No Chats Were Found</div>}

        {shouldFetchMoreNewMessages.current && <><MessageSkeleton /><MessageSkeleton /></>}
      </div>

      {unSeenCount > 0 && (
        <button className="BgNew text-white rounded-circle" 
        onClick={() => { 
          
          clearSearch(); 
          directChatLastSeenSetHandler(currentUserId, searchedMessage?.businessId, chatId, true); 
        setChatMessages([]);
         }}>
          <small className="bg-danger small-text rounded-pill">{unSeenCount}</small>
          <RiArrowDownLine />
        </button>
      )}
    </>
  );
};

