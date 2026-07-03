import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import moment from 'moment';
import { RootState, useAppSelector } from 'src/store';
import { IWSMessage, IWSChatList, IWSChatHandleEditMessagePayload, IWsChatInfoData } from 'src/types/chat';
import { IWsChatParticipants } from 'src/types/workspace';
import { useMessages } from 'src/hooks/form/useMessages';
import { FirebaseServiceInstance } from 'src/Services/firebase.service';
import Styles from './styles.module.scss';
import WSChatMessage from './WSChatMessage';
import SpaceMemberView from './SpacesMemberView';
import MessageSkeleton from 'src/pages/DirectMessage/components/DirectChatSearchComponent/MessageSkeleton';
import _ from 'lodash';
import { useDispatch } from 'react-redux';
import { addMessagesToWsChat, setWsChatInfoInitialFetchStatusTrue, setWsChatInfoOldFetched, updateMessagesToWsChat } from 'src/store/apps/chat';
import { ChatMessagesFetchingStatus } from 'src/enums/messageEnum';
import { useAuth } from 'src/hooks/useAuth';
import { SearchModeComponent } from './SearchModeComponent';
import { NULL } from 'sass';
import RenderAvatar from 'src/components/common/RenderAvatar';
import { FileStorage } from 'src/Services/FileStorage.service';
import typingIndicator from 'src/assets/typingIndicate.gif'
import CreateFromTaskCanvas from 'src/components/TaskOffCanvas/CreateFromTaskCanvas';
import { getTodayDate } from 'src/utils/date';
import { IUser } from 'src/types/auth';

const toMillis = (value) => {
  if (value == null) return value;
  if (typeof value === "number") return value < 1e12 ? value * 1000 : value;
  if (typeof value?.toMillis === "function") return value.toMillis();
  if (typeof value?.seconds === "number") {
    const nanos = typeof value?.nanoseconds === "number" ? value.nanoseconds : 0;
    return value.seconds * 1000 + Math.floor(nanos / 1e6);
  }
  return value;
};

const formatMessageDate = (createdAt) => {
  const millis = toMillis(createdAt);
  if (!millis) return '';
  const date = moment(millis);
  if (!date.isValid()) return '';
  const formattedDate = date.format('YYYY-MM-DD');
  const todayDate = moment().format('YYYY-MM-DD');
  return formattedDate === todayDate ? 'Today' : date.format('MMM DD, YYYY');
};

interface IMessagesContentViewProps {
  chatId: string;
  searchMemeber: string;
  selectedOption?: string;
  setWSMessageChatMessageReference: Function;
  workspaceId: string;
  wsParticipants: IWsChatParticipants[];
  handleDeleteMessage: (messageId: string) => void;
  setEditMessage: (payload: IWSChatHandleEditMessagePayload) => void;
  searchedMessage: any;
  setSearchedMessage: (message: IWSMessage | null) => void;
  setCountZero: (chatId: string) => void;
  setEditClicked: (payload: any) => void;
  onResendMessage?: (message: IWSMessage) => void;

}

const MessagesContentView = ({
  chatId,
  searchMemeber,
  selectedOption,
  setWSMessageChatMessageReference,
  workspaceId,
  handleDeleteMessage,
  setEditMessage,
  wsParticipants,
  searchedMessage,
  setSearchedMessage,
  setCountZero,
  setEditClicked,
  onResendMessage
}: IMessagesContentViewProps) => {
  const rawChatMessages: IWSMessage[] = useAppSelector((state: RootState) => {
    try {
      const msgs = state.Chat.WsChatMessage[chatId] || [];
      if (!Array.isArray(msgs)) return [];
      return _.sortBy(
        _.uniqBy(msgs, 'id'),
        [
          (m) => ((m as any)?.clientOrder ?? toMillis(m?.createdAt) ?? (m as any)?.clientCreatedAt ?? 0),
          'id'
        ]
      );
    } catch {
      return [];
    }
  });
  const chatInfo: IWsChatInfoData = useAppSelector((state: RootState) => state.Chat.WsChatFetchInfo?.[chatId]);
  const sideBarchat = useAppSelector((state: RootState) => state.Chat.WsChatLastSeenData?.[chatId]);
  const { user } = useAuth();

  const { collection, firestore, onSnapshot, where, orderBy, query, limit, getDocs, startAfter } = FirebaseServiceInstance;
  const currentUserId = user?._id;
  const businessId = user?.businessId;

  const { addEmojiReactionOnWSMsg, removeEmojiReactionOnWSMsg, listenToGroupChatLastSeen } = useMessages(currentUserId);
  const dispatch = useDispatch()
  const {
    loadOlderWsChatMessagesFromFirestore,
    loadLatestWsChatMessagesFromFirestore,
    listenWSTypingUsers,
  } = useMessages(currentUserId);
  const listInnerRef = useRef<HTMLDivElement>(null);
  const shouldFetchMoreOldMessages = useRef(true);
  const isInitialMessagesFetched = useRef(false);
  const isFetchingOldMsgs = useRef(false);
  const limitToFetch = 25;

  const [wsMessage, setWsMessage] = useState<IWSMessage[]>([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [showOldMsgLoader, setShowOldMsgLoader] = useState(false);

  const [loading, setLoading] = useState(false);
  const [isSearchModeOn, setIsSearchOnMode] = useState(false);
  const [groupLastSeen, setGroupLastSeen] = useState([]);
  const [lastFetchMessage, setLastFetchMessage] = useState(false);
  const [initialScrollDone, setInitialScrollDone] = useState(false);
  const [searchedMessageData, setSearchedMessageData] = useState<IWSMessage | null>(null);
  const wMessagesRef = collection(firestore, `tenants/${businessId}/workspace-chats/${chatId}/workspace-chat-messages`);
  const isFetching = useRef(false);
// task canvas State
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
// task canvas State

  const chatMessages: IWSMessage[] = useMemo(() => {
    if (!rawChatMessages?.length) return [];
    const byHash = new Map<string, IWSMessage>();
    const rank = (msg: IWSMessage) => {
      if (msg?.localStatus === "pending") return 0;
      if (msg?.localStatus === "failed") return 1;
      return 2;
    };

    rawChatMessages.forEach((msg) => {
      const key = msg?.messageHash || msg?.id;
      const existing = byHash.get(key);
      if (!existing) {
        byHash.set(key, msg);
        return;
      }

      const existingRank = rank(existing);
      const msgRank = rank(msg);
      let winner =
        msgRank > existingRank
          ? msg
          : msgRank < existingRank
            ? existing
            : (msg?.createdAt || 0) >= (existing?.createdAt || 0)
              ? msg
              : existing;

      const hadPending =
        existing?.localStatus === "pending" || msg?.localStatus === "pending";
      const hadFailed =
        existing?.localStatus === "failed" || msg?.localStatus === "failed";
      if (!winner?.localStatus && (hadPending || hadFailed)) {
        winner = { ...winner, localStatus: "sent" };
      }

      byHash.set(key, winner);
    });

    return _.sortBy(Array.from(byHash.values()), "createdAt");
  }, [rawChatMessages]);
  // 🔹 Initial Fetch
  const getInitialWMessages = async () => {
    if (!chatId) return;
    setLoading(true);
    try {
      const initialQuery = query(
        wMessagesRef,
        orderBy('createdAt', 'desc'),
        limit(limitToFetch)
      );
      const querySnapshot = await getDocs(initialQuery);
      const initialMessages = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as IWSMessage[];

      if (initialMessages.length < limitToFetch) {
        shouldFetchMoreOldMessages.current = false;
      }

      if (querySnapshot.docs.length > 0) {
        lastDocRef.current = querySnapshot.docs[querySnapshot.docs.length - 1];
      }

      setWsMessage(initialMessages.reverse());
      requestAnimationFrame(() => {
        if (listInnerRef.current) {
        }
        setTimeout(() => {
          setLoading(false)
          listInnerRef.current.scrollTop = listInnerRef.current.scrollHeight + 1000;

        }, 1500);

      });
      isInitialMessagesFetched.current = true;
    } catch (error) {
      console.error("Error fetching initial messages:", error);
    } finally {
    }
  };


  //searched work
  useEffect(() => {
    if (chatId) {
      setSearchedMessageData(null);
      setIsSearchOnMode(false);
      setInitialScrollDone(false);
    }
    return () => {
      shouldFetchMoreOldMessages.current = true;
      isFetching.current = false;
      isInitialMessagesFetched.current = false;
      setInitialScrollDone(false);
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
    const isMessageRendered = chatMessages.some((msg) => msg.id === searchedMessage?.document?.id);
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

  }, [searchedMessage, chatMessages])

  //searched work

  // 🔹 Listener for new messages
  const attachListener = useCallback(() => {
    const workspaceRef = collection(firestore, `tenants/${businessId}/workspace-chats/`);
    const chatQuery = query(workspaceRef, where('id', '==', chatId), limit(1));
    const unsubscribe = onSnapshot(chatQuery, (querySnapshot) => {
      querySnapshot.forEach((doc) => {
        const latestMessageList = {
          id: doc.id,
          ...doc.data(),
        } as IWSChatList;
        const latestMessage = latestMessageList.lastSentMessage as IWSMessage;
        const isExist = chatMessages?.find((msg) => msg.id === latestMessage.id)
        if (!isExist && !latestMessage?.isDeleted) {
          setSearchedMessageData((prev) => prev ? null : prev)
          setIsSearchOnMode((prev) => prev ? false : prev)

          dispatch(addMessagesToWsChat({
            chatId: chatId,
            messages: [latestMessage],
            addPosition: 'end'
          }))
        } else {
          dispatch(updateMessagesToWsChat({ chatId: chatId, latestMessage: latestMessage }))
        }
      });
    });

    return unsubscribe;
  }, [chatMessages, searchedMessage]);


  const loadOlderMessages = useCallback(async () => {
    if (
      showOldMsgLoader ||
      isFetchingOldMsgs.current ||
      !shouldFetchMoreOldMessages.current ||
      !chatMessages.length ||
      !chatInfo?.isInitialMessagesFetched ||
      chatInfo?.previousMessageFetchingStatus === ChatMessagesFetchingStatus.FetchedAll
    ) {
      shouldFetchMoreOldMessages.current = false;
      return;
    }
    const container = listInnerRef.current;
    if (!container) return;
    const prevScrollTop = container.scrollTop;
    const prevScrollHeight = container.scrollHeight;

    try {
      isFetchingOldMsgs.current = true;
      setShowOldMsgLoader(true);

      const fetchedLength = await loadOlderWsChatMessagesFromFirestore(chatMessages[0], limitToFetch);
      if (limitToFetch > fetchedLength) {
        shouldFetchMoreOldMessages.current = false;
        dispatch(setWsChatInfoOldFetched({ chatId, status: ChatMessagesFetchingStatus.FetchedAll }));
      } else {
        shouldFetchMoreOldMessages.current = true;
      }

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
  }, [chatMessages, chatInfo, chatId, dispatch, loadOlderWsChatMessagesFromFirestore, showOldMsgLoader]);

  //new

  // 🔹 Scroll Listener
  const handleScroll = useCallback((event: Event) => {
    const target = event.target as HTMLElement;
    if (target.scrollTop == 0) { { loadOlderMessages() } };
  }, [loadOlderMessages]);

  useEffect(() => {
    if (!chatId) return
    const unsubscribe = attachListener()
    setLastFetchMessage(false)

    return () => {
      unsubscribe()
      shouldFetchMoreOldMessages.current = true;
      isFetchingOldMsgs.current = false;
      isInitialMessagesFetched.current = false;
      setLastFetchMessage(false)

    };
  }, [chatId]);
  useEffect(() => {
    if (!rawChatMessages?.length || !chatId) return;
    const now = Date.now();
    rawChatMessages.forEach((msg) => {
      if (msg?.localStatus === "pending" && msg?.createdAt && now - msg.createdAt > 120000) {
        dispatch(updateMessagesToWsChat({
          chatId,
          latestMessage: { ...msg, localStatus: "failed" }
        }));
      }
    });
  }, [rawChatMessages, chatId, dispatch]);
  useEffect(() => {
  const unsub = listenToGroupChatLastSeen(
    businessId,
    chatId,
    (users) => {
      setGroupLastSeen(users); // store in state
    }
  );

  return () => {
    unsub();  // cleanup listener
  };
}, [chatId]);
  useEffect(() => {

    if (
      (chatMessages.length < limitToFetch) &&
      !isInitialMessagesFetched.current &&
      !chatInfo?.isInitialMessagesFetched &&
      chatId &&
      !isFetchingOldMsgs.current
      && chatInfo?.previousMessageFetchingStatus !== ChatMessagesFetchingStatus.FetchedAll
    ) {
      isInitialMessagesFetched.current = true;
      isFetchingOldMsgs.current = true;
      setShowOldMsgLoader(true);
      loadLatestWsChatMessagesFromFirestore(chatId, limitToFetch)
        .then((fetchedMessagesLength) => {
          if (fetchedMessagesLength < limitToFetch) {
            shouldFetchMoreOldMessages.current = false;
            dispatch(setWsChatInfoOldFetched({ chatId, status: ChatMessagesFetchingStatus.FetchedAll }));
          }
        })
        .finally(() => {
          isFetchingOldMsgs.current = false;
          dispatch(setWsChatInfoInitialFetchStatusTrue(chatId));
          requestAnimationFrame(() => {
            setShowOldMsgLoader(false);
          });
        });
    }
  }, [chatId, chatMessages.length, chatInfo, dispatch, loadLatestWsChatMessagesFromFirestore]);

  // new end
const handleTaskChange = (value) => {
    if(value && value !== ""){
      setCanvasFormData({...canvasFormData, title: value });
      setShowCreateCanvas(true)
    }
  };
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
  useEffect(() => {
    const el = listInnerRef.current;
    if (!el) return;
    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);
  
  
  useEffect(() => {
   if (!chatId || !currentUserId) return;
  const unsub = listenWSTypingUsers(chatId, currentUserId, (users)=>{setTypingUsers(users)});

  return () => {
    unsub();  // cleanup listener
  };
}, [chatId, currentUserId]);
useEffect(()=>{
  if(typingUsers?.length){
    const difference = listInnerRef.current.scrollHeight - listInnerRef.current.scrollTop;
    if(difference <= 1000){
        const typingElement = document.getElementById(`typingIndicator`);
        if (typingElement) {
          typingElement.scrollIntoView({ block: "end", })
        }
      
    }
              
  }
},[typingUsers])
if (selectedOption !== 'message') {
  return <SpaceMemberView wsParticipants={wsParticipants} searchMemeber={searchMemeber} />;
}

if (isSearchModeOn && searchedMessageData) {
    return (
      <SearchModeComponent
        searchedMessage={searchedMessageData}
        currentUserId={currentUserId}
        chatId={chatId}
        clearSearch={clearSearch}
        addEmojiReactionOnWSMsg={addEmojiReactionOnWSMsg}
        removeEmojiReactionOnWSMsg={removeEmojiReactionOnWSMsg}
        setWSMessageChatMessageReference={setWSMessageChatMessageReference}
        handleDeleteMessage={handleDeleteMessage}
        setEditMessage={setEditMessage}
        wsParticipants={wsParticipants}
        setEditClicked={setEditClicked}
      />
    );
  }


  return (
    <>
        <CreateFromTaskCanvas
                    performanceGoalId={goalDetails?.performanceGoalId}
                    refetch={() => ()=>{}}
                    show={showCreateCanvas}
                    setShow={setShowCreateCanvas}
                    selectedParticipants={selectedParticipants}
                    setSelectedParticipants={setSelectedParticipants}
                    selectedAssignee={selectedAssignee}
                    setSelectedAssignee={setSelectedAssignee}
                    selectedWorkspace={selectedWorkspace}
                    setSelectedWorkspace={setSelectedWorkspace}
                    setCanvasFormData={setCanvasFormData}
                    CanvasFormData={canvasFormData}
                    setGoalDetails={setGoalDetails}
                    GoalDetails={goalDetails}
                    setDescription={setDescription}
                    description={description}
                    comments={comments}
                    setComments={setComments}
                />
    <div id="workspace-chat-container" className={Styles.WSChatMessagesMainContainer} ref={listInnerRef}>
      {!chatInfo?.isInitialMessagesFetched || showOldMsgLoader ? (
        <>
          <MessageSkeleton />
          <MessageSkeleton />
        </>
      ) : null}


      {!chatInfo?.isInitialMessagesFetched ? null : (
        !chatMessages?.length && !shouldFetchMoreOldMessages.current
          ? <div className={Styles.NoWSMessageNotification}>No Chats Were Found</div>
          : null
      )}

      {isFetching?.current == true ? null : chatMessages.map((msg, i) => {
        const date = formatMessageDate(msg?.createdAt);
        const prevDate = formatMessageDate(chatMessages[i - 1]?.createdAt);
        const prevDateUnformated = chatMessages[i - 1]?.createdAt;
        const samesender = chatMessages[i - 1]?.senderId == msg?.senderId && prevDate == date ;
        
        const messageReaders = groupLastSeen?.filter((singleUser)=>{
          if(chatMessages?.length == i+1){
            return singleUser?.isOnChatScreen || msg?.createdAt < singleUser?.lastSeenAt
          }else{
            return chatMessages[i + 1]?.createdAt > singleUser?.lastSeenAt && msg?.createdAt < singleUser?.lastSeenAt && singleUser?.isOnChatScreen == false 
          }
        })?.map((readerUser)=>{
            const readerName = wsParticipants?.find((wsParticipant) => wsParticipant?._id == readerUser?.userId)?.name || ''
            return {...readerUser,userName : readerName}
        })
        return (
          <React.Fragment key={msg?.id}>
            {prevDate !== date && <div className={`${Styles.WSChatMainDate} py-2`}>{date}</div>}
            {sideBarchat && sideBarchat?.lastSeenAt < msg?.createdAt && sideBarchat?.lastSeenAt > prevDateUnformated && 
            msg?.senderId != currentUserId &&
            // <div className={Styles.WSChatMainDate}>New Messages</div>
            <div className="newMsgDivider">New Messages</div>
          }
  

            <WSChatMessage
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
              isTextEdited={msg?.isTextEdited}
              isDeleted={msg?.isDeleted}
              addEmojiReactionOnWSMsg={addEmojiReactionOnWSMsg}
              removeEmojiReactionOnWSMsg={removeEmojiReactionOnWSMsg}
              createdAt={msg?.createdAt}
              clientCreatedAt={(msg as any)?.clientCreatedAt}
              replyMessage={msg?.replyMessage}
              setWSMessageChatMessageReference={setWSMessageChatMessageReference}
              wsParticipants={wsParticipants}
              handleDeleteMessage={handleDeleteMessage}
              setEditMessage={setEditMessage}
              setEditClicked={setEditClicked}
              onResendMessage={onResendMessage}
              workspaceId={workspaceId}
              setSearchedMessage={setSearchedMessage}
              messageReaders={messageReaders}
              samesender={samesender}
              handleTaskChange={handleTaskChange}
              localStatus={msg?.localStatus}
            />
            
            <div key={msg?.id + "scroll"} id={`messageIdscroll::${msg?.id}`}>

            </div>
            
          </React.Fragment>
        );
      })}
      <div id="last-div"></div>
       <div id={`typingIndicator`} className={`d-flex ${Styles.TypingIndicatorRow}`}>

      {typingUsers?.length > 0 && 
      <>
     { typingUsers?.map((item)=>{
        
        const typingPersonName = wsParticipants?.find((wsParticipant) => wsParticipant?._id == item)?.name || ''
        return(
          <RenderAvatar
          image={FileStorage.userProfileGet(businessId, item)}
          name={typingPersonName}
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
    </div>
    </>
  );
};

export default React.memo(MessagesContentView);