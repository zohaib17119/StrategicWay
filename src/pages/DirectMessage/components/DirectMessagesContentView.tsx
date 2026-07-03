import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import moment from 'moment';
import _ from 'lodash';

import Styles from '../styles.module.scss';
import { RootState, useAppDispatch, useAppSelector } from 'src/store';
import { IDirectChatHandleEditMessagePayload, IDirectChatInfoData, IDirectMessage } from 'src/types/chat';
import { useMessages } from 'src/hooks/form/useMessages';
import ChatMessage from './DirectChatMessage';
import { setDirectChatInfoInitialFetchStatusTrue, setDirectChatInfoOldFetched } from 'src/store/apps/chat';
import { ChatMessagesFetchingStatus } from 'src/enums/messageEnum';
import { SearchModeComponent } from './SearchDirectMessagesContentView';
import MessageSkeleton from './DirectChatSearchComponent/MessageSkeleton';
import { useAuth } from 'src/hooks/useAuth';
import RenderAvatar from 'src/components/common/RenderAvatar';
import { FileStorage } from "src/Services/FileStorage.service";
import typingIndicator from 'src/assets/typingIndicate.gif'
import { getTodayDate } from 'src/utils/date';
import { IUser } from 'src/types/auth';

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

interface IMessagesContentViewProps {
  chatMateId: string;
  setCountZero: (chatId: string) => void;
  chatId: string;
  searchedMessage: IDirectMessage | null;
  setSearchedMessage: (message: IDirectMessage | null) => void;
  handleDeleteMessage: (messageId: string) => void;
  setEditClicked: (messageId: string) => void;
  setEditMessage: (payload: IDirectChatHandleEditMessagePayload) => void;
  onResendMessage?: (message: IDirectMessage) => void;
}

const MessagesContentView = ({
  chatMateId,
  setCountZero,
  chatId = '',
  searchedMessage,
  setSearchedMessage,
  handleDeleteMessage,
  setEditMessage,
  setEditClicked,
  onResendMessage,
}: IMessagesContentViewProps) => {

  const chatMessages: IDirectMessage[] = useAppSelector((state: RootState) => {
    try {
      const msgs = state.Chat.directChatMessage[chatId] || [];
      if (!Array.isArray(msgs)) return [];
      return _.sortBy(_.uniqBy(msgs, 'id'), (m) => {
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
      });
    } catch {
      return [];
    }
  });

  const chatInfo: IDirectChatInfoData = useAppSelector((state: RootState) => state.Chat.directChatFetchInfo?.[chatId]);
  const { user, loginStatus: status } = useAuth()
  const currentUserId = user._id
  const userbusinessId = user.businessId
  const dispatch = useAppDispatch();
  const listInnerRef = useRef<HTMLDivElement>(null);
  const userLastSeen = useAppSelector((state) => state.Chat.directChatLastSeenData[chatId]);

  const {
    loadOlderDirectChatMessagesFromFirestore,
    addEmojiReactionOnDirectMsg,
    removeEmojiReactionOnDirectMsg,
    setDirectMessageChatMessageReference,
    loadLatestDirectChatMessagesFromFirestore,
    listenToDirectChatLastSeen,
    listenDirectChatTypingUsers
  } = useMessages(currentUserId);

  const shouldFetchMoreOldMessages = useRef(true);
  const isInitialMessagesFetched = useRef(false);
  const limitToFetch = 25;

  const isFetching = useRef(false);
  const isFetchingOldMsgs = useRef(false);
  const [showOldMsgLoader, setShowOldMsgLoader] = useState(false);
  const [lastFetchMessage, setLastFetchMessage] = useState(false);
  const [initialScrollDone, setInitialScrollDone] = useState(false);
  const [chatMateLastSeenData, setChatMateLastSeenData] = useState(null);

  const [isSearchModeOn, setIsSearchOnMode] = useState(false);
  const [searchedMessageData, setSearchedMessageData] = useState<IDirectMessage | null>(null);
  const [typingUsers, setTypingUsers] = useState([]);
  const { userProfiles } = useAuth()

const [showCreateCanvas, setShowCreateCanvas] = useState(false);
    const [canvasFormData, setCanvasFormData] = useState({
        title: "",
        taskdueDate: getTodayDate(),
        percentage: 0,
        comments: [],
        history: []
    });
    const [goalDetails, setGoalDetails] = useState({
        performanceGoalId: "",
        businessGoal: { _id: "", value: "", label: "", title: "", description: "" },
        dueDate: getTodayDate(),
        steps: [""],
        departments: [],
        tasks: []
    });
    const [selectedParticipants, setSelectedParticipants] = useState<IUser[]>([]);
    const [selectedAssignee, setSelectedAssignee] = useState<IUser[]>([]);
    const [selectedWorkspace, setSelectedWorkspace] = useState([]);
    const [description, setDescription] = useState("");
    const [comments, setComments] = useState([]);

    const handleTaskChange = (value) => {
        if(value && value !== ""){
          setCanvasFormData({...canvasFormData, title: value });
          setShowCreateCanvas(true)
        }
      };
// task canvas State
  // 🔹 Initial message load
  useEffect(() => {
    if (
      (chatMessages.length < limitToFetch) &&
      !isInitialMessagesFetched.current &&
      !chatInfo?.isInitialMessagesFetched &&
      chatId &&
      !isFetchingOldMsgs.current &&
      chatInfo?.previousMessageFetchingStatus !== ChatMessagesFetchingStatus.FetchedAll
    ) {
      isInitialMessagesFetched.current = true;
      isFetchingOldMsgs.current = true;
      setShowOldMsgLoader(true);

      loadLatestDirectChatMessagesFromFirestore(chatId, limitToFetch, userbusinessId)
        .then((fetchedMessagesLength) => {
          if (fetchedMessagesLength < limitToFetch) {
            shouldFetchMoreOldMessages.current = true;
            dispatch(setDirectChatInfoOldFetched({ chatId, status: ChatMessagesFetchingStatus.FetchedAll }));
          }
        })
        .finally(() => {
          isFetchingOldMsgs.current = false;
          dispatch(setDirectChatInfoInitialFetchStatusTrue(chatId));
          requestAnimationFrame(() => {
            setShowOldMsgLoader(false);
          });
        });
    }
  }, [chatId, chatMessages.length, chatInfo, dispatch, loadLatestDirectChatMessagesFromFirestore]);


  useLayoutEffect(() => {
    if (!chatInfo?.isInitialMessagesFetched || !chatMessages?.length || initialScrollDone) return;
    const container = listInnerRef.current;
    if (!container) return;
    container.style.scrollBehavior = 'auto';
    const marker = document.getElementById('last-div');
    if (marker) {
      marker.scrollIntoView({ block: 'end' });
      requestAnimationFrame(() => {
        marker.scrollIntoView({ block: 'end' });
      });
    } else {
      container.scrollTop = container.scrollHeight;
    }
    requestAnimationFrame(() => {
      if (container) container.style.scrollBehavior = 'smooth';
    });
    setInitialScrollDone(true);
    setLastFetchMessage(true);
  }, [chatMessages?.length, chatInfo?.isInitialMessagesFetched, initialScrollDone]);
  // ✅ FIX: Smooth scroll for load older messages
  const loadOlderMessages = useCallback(async () => {
    if (
      showOldMsgLoader ||
      isFetchingOldMsgs.current ||
      !shouldFetchMoreOldMessages.current ||
      !chatMessages.length ||
      !chatInfo?.isInitialMessagesFetched ||
      chatInfo?.previousMessageFetchingStatus === ChatMessagesFetchingStatus.FetchedAll
    ) return;

    const container = listInnerRef.current;
    if (!container) return;

    const prevScrollTop = container.scrollTop;
    const prevScrollHeight = container.scrollHeight;

    try {
      isFetchingOldMsgs.current = true;
      setShowOldMsgLoader(true);

      const fetchedLength = await loadOlderDirectChatMessagesFromFirestore(chatMessages[0], limitToFetch);
      if (limitToFetch > fetchedLength) {
        shouldFetchMoreOldMessages.current = false;
        dispatch(setDirectChatInfoOldFetched({ chatId, status: ChatMessagesFetchingStatus.FetchedAll }));
      }

      // ✅ Restore scroll smoothly (WhatsApp-like)
      requestAnimationFrame(() => {
        if (container) {
          container.style.scrollBehavior = 'auto';
          const newHeight = container.scrollHeight;
          container.scrollTop = prevScrollTop + (newHeight - prevScrollHeight);
          requestAnimationFrame(() => {
            if (container) container.style.scrollBehavior = 'smooth';
          });
        }
      });

    } catch (err) {
      console.error('Error fetching more messages:', err);
    } finally {
      isFetchingOldMsgs.current = false;
      setShowOldMsgLoader(false);
    }
  }, [chatMessages, chatInfo, chatId, dispatch, loadOlderDirectChatMessagesFromFirestore, showOldMsgLoader]);

  // 🔹 Reset search state when chat changes
  useEffect(() => {
    if (chatId) {
      setSearchedMessageData(null);
      setIsSearchOnMode(false);
      setLastFetchMessage(false)
      setInitialScrollDone(false)

    }
    return () => {
      shouldFetchMoreOldMessages.current = true;
      isFetching.current = false;
      isInitialMessagesFetched.current = false;
      setLastFetchMessage(false)
      setInitialScrollDone(false)

    };
  }, [chatId]);

  const clearSearch = () => {
    setSearchedMessageData(null);
    setIsSearchOnMode(false);
    setSearchedMessage(null);
    setTimeout(() => {
      if (listInnerRef.current) {
        listInnerRef.current.scrollTop = listInnerRef.current.scrollHeight + 5000;
      }
      setCountZero(chatId);
    }, 1000);
  };

  // 🔹 Search scroll highlight
  useEffect(() => {

    if (!searchedMessage) {
      return
    }
    // check if the message is searched
    const isMessageRendered = chatMessages.some((msg) => msg.id === searchedMessage.id);
    if (isMessageRendered) {
      const messageElement = document.getElementById(`messageId::${searchedMessage.id}`);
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

  }, [searchedMessage, chatMessages])

  // 🔹 Scroll listener
  const handleScroll = useCallback((event: React.UIEvent<HTMLDivElement>) => {
    const target = event.currentTarget;
    if (target.scrollTop <= 5) loadOlderMessages();
  }, [loadOlderMessages]);

  
  // Unsubscribe jab component unmount ho
  useEffect(() => {
      const unsub = listenToDirectChatLastSeen(user.businessId, chatId, chatMateId, (data) => {
        console.log("Last seen updated:", data);
        setChatMateLastSeenData(data);
      });
      
  return () => {
    unsub(); // cleanup on leaving screen
  };
}, [chatId]);

  useEffect(() => {
    if (!chatId || !currentUserId) return;
    
  const unsub = listenDirectChatTypingUsers(chatId, currentUserId, (users)=>{setTypingUsers(users)});
  return ()=>{
     unsub();
    }
}, [chatId, currentUserId]);
useEffect(()=>{
  if(typingUsers?.length){
    const difference = listInnerRef.current.scrollHeight - listInnerRef.current.scrollTop;
    if(difference <= 2427){
      console.log("it runs ")
        const typingElement = document.getElementById(`typingDirctIndicator`);
        if (typingElement) {
          typingElement.scrollIntoView({ block: "end", })
        }}}
},[typingUsers])
  useEffect(()=>{
    const marker = document.getElementById('last-div')
    if(marker){
    marker?.scrollIntoView({ block: 'end' });
  }
},[lastFetchMessage,chatId])

  // ✅ Render Search Mode
  if (isSearchModeOn && searchedMessageData) {
    return (
      <SearchModeComponent
        searchedMessage={searchedMessageData}
        currentUserId={currentUserId}
        chatId={chatId}
        clearSearch={clearSearch}
        addEmojiReactionOnDirectMsg={addEmojiReactionOnDirectMsg}
        removeEmojiReactionOnDirectMsg={removeEmojiReactionOnDirectMsg}
        setDirectMessageChatMessageReference={setDirectMessageChatMessageReference}
        handleDeleteMessage={handleDeleteMessage}
        setEditMessage={setEditMessage}
        setEditClicked={setEditClicked}
      />
    );
  }

  if (!chatMessages?.length && !chatInfo?.isInitialMessagesFetched ) {
    return (
      <div
      // id="direct-chat-container"
      className={`${Styles.DirectChatMessagesMainContainer} list`}
      // ref={listInnerRef}
      // onScroll={handleScroll}
    >
       <div>
            <MessageSkeleton />
            <MessageSkeleton />
          </div>
      </div>
    )
  }
  return(
      !chatMessages?.length  ?

      <div
        className={`${Styles.DirectChatMessagesMainContainer} list`}
      >
    <div className={Styles.NoDirectMessageNotification}>No Chats Were Found</div> 
    </ div>
    :
    <>
     <div
      id="direct-chat-container"
      className={`${Styles.DirectChatMessagesMainContainer} list`}
      ref={listInnerRef}
      onScroll={handleScroll}
    >
      {
        // shouldFetchMoreOldMessages.current 
        chatInfo?.previousMessageFetchingStatus !== ChatMessagesFetchingStatus.FetchedAll
        &&
        (chatMessages?.length < limitToFetch ? null :
          <div>
            <MessageSkeleton />
            <MessageSkeleton />
          </div>
        )
      }
      {/* {showOldMsgLoader && <div className="text-center my-5">Loading ! Please wait...</div>} */}

      {chatMessages.map((msg, i) => {

        const date = formatMessageDate(getMessageTimeValue(msg));
        const prevDate = formatMessageDate(getMessageTimeValue(chatMessages[i - 1]));
        const prevMsgCreated = getMessageTimeValue(chatMessages[i - 1]);
        const lastSeen = userLastSeen?.lastSeenAt ? new Date(userLastSeen?.lastSeenAt) : null;
        const msgCreatedAtTime = getMessageTimeValue(msg);
        const isUnread = lastSeen && new Date(msgCreatedAtTime) > lastSeen;
        const showTickBlue = chatMateLastSeenData && (chatMateLastSeenData?.isOnChatScreen == true || chatMateLastSeenData?.lastSeenAt > msgCreatedAtTime) ? true : false
        // const showUnread = isUnread && (i === 0 || new Date(chatMessages[i - 1]?.createdAt) <= lastSeen);
        const showUnread = userLastSeen?.lastSeenAt && msgCreatedAtTime > userLastSeen?.lastSeenAt && userLastSeen?.lastSeenAt > prevMsgCreated;
        const samesender = chatMessages[i - 1]?.senderId == msg?.senderId && prevDate == date
        return (
          <React.Fragment key={msg?.id}>
            {date && prevDate !== date && <div className={Styles.DirectChatMainDate}>{date}</div>}
            {showUnread && msg?.senderId != user._id && 
                        <div className="newMsgDivider">New Messages</div>
            // <div className={Styles.DirectChatMainDate}>New Messages</div>
            }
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
              setSearchedMessage={setSearchedMessage}
               showTickBlue={showTickBlue}
               samesender={samesender}
               shouldAddSenderGap={!samesender && !!date && prevDate === date}
               onResendMessage={onResendMessage}
               message={msg}
             />
            <div key={msg?.id} id={`messageIdscroll::${msg?.id}`}></div>

          </React.Fragment>
        );
      })}
       <div id={`typingDirctIndicator`} className={`d-flex ${Styles.TypingIndicatorRow}`}>

      {typingUsers?.length > 0 && 
      <>
     { typingUsers?.map((item)=>{
        const typingPersonName = userProfiles?.find((wsParticipant) => wsParticipant?._id == item)
        const typingName = typingPersonName?.firstName + " " + typingPersonName?.lastName || ""
        return(
          <RenderAvatar
          image={FileStorage.userProfileGet(userbusinessId, item)}
          name={typingName}
          varaint="round"
          size="x-small"
          // customClass='chatAvatarResp'
          />
         )
      })} 
            <img className={Styles?.typingIndicater} src={typingIndicator} />
      </>
            }
            </div>
            <div  id={`last-div`}></div>
    </div>
    </>
  );
};

export default MessagesContentView;

