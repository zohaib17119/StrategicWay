import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import moment from 'moment';
import _ from 'lodash';

import Styles from './styles.module.scss';
import { useAppDispatch, useAppSelector } from 'src/store';
import { IDirectMessage, IWSMessage } from 'src/types/chat';
import { useMessages } from 'src/hooks/form/useMessages';
import { ChatMessagesFetchingStatus } from 'src/enums/messageEnum';
import { RiArrowDownLine } from 'react-icons/ri';
import WSChatMessage from './WSChatMessage';
import MessageSkeleton from 'src/pages/DirectMessage/components/DirectChatSearchComponent/MessageSkeleton';

const formatMessageDate = (createdAt) => {
    const formattedDate = moment(createdAt).format('YYYY-MM-DD');
    const todayDate = moment().format('YYYY-MM-DD');
    return formattedDate === todayDate ? 'Today' : moment(createdAt).format('MMM DD, YYYY');
};

interface ISearchModeComponentProps {
    searchedMessage: IWSMessage;
    currentUserId: string;
    chatId: string;
    clearSearch: Function;
    addEmojiReactionOnWSMsg: Function;
    removeEmojiReactionOnWSMsg: Function;
    setWSMessageChatMessageReference: Function;
    handleDeleteMessage: Function;
    setEditMessage: Function;
    wsParticipants: any;
    setEditClicked: Function;
}

export const SearchModeComponent = ({
    searchedMessage,
    currentUserId,
    chatId,
    addEmojiReactionOnWSMsg,
    removeEmojiReactionOnWSMsg,
    setWSMessageChatMessageReference,
    handleDeleteMessage,
    setEditMessage,
    clearSearch = () => { },
    wsParticipants,
    setEditClicked,
}: ISearchModeComponentProps) => {

    const { WsChatLastSeenSetHandler, getWSChatMessagesRange, getOlderWSChatMessages, getNewerWSChatMessages } = useMessages(null);
    const [fetchingSearched, setFetchingSearched] = useState(true);
    const [chatMessages, setChatMessages] = useState<IWSMessage[]>([searchedMessage]);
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

    const userLastSeen = useAppSelector((state) => state.Chat.WsChatLastSeenData[chatId]);
    const isUnreadExist = useAppSelector((state) => state.Chat?.WsChatLastSeenData);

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
        getWSChatMessagesRange(searchedMessage, 2)
            .then((messages) => {
                setChatMessages(_.sortBy(_.uniqBy([...messages], 'id'), 'createdAt'));
                shouldFetchMoreOldMessages.current = true;
                setTimeout(() => setFetchingSearched(false), 1200);
            })
            .catch(console.error)
            .finally(() => {
                isInitialMessagesFetched.current = true;
                if (searchedMessage) {
                    setUnSeenCount(0);
                    WsChatLastSeenSetHandler(currentUserId, searchedMessage?.businessId, chatId, false);
                }
            });
    }, [searchedMessage]);

    const loadOlderMessages = useCallback(async () => {
        console.log("yahan hoon 1234578978")
        if (
            isFetchingOldMsgs.current ||
            !shouldFetchMoreOldMessages.current ||
            !chatMessages.length ||
            !isInitialMessagesFetched.current ||
            previousMessageFetchingStatus.current === ChatMessagesFetchingStatus.FetchedAll
        ) return;
        console.log("yahan hoon 12")
        const list = listInnerRef.current;
        if (!list) return;
        console.log("yahan hoon 12345")

        // 🔹 Save current position
        const prevScrollHeight = list.scrollHeight;
        const prevScrollTop = list.scrollTop;

        try {
            isFetchingOldMsgs.current = true;
            setShowOldMsgLoader(true);

            const olderFetchedMessages = await getOlderWSChatMessages(chatMessages[0], limitToFetch);
            if (limitToFetch > olderFetchedMessages.length) shouldFetchMoreOldMessages.current = false;

            setTimeout(() => {
                setChatMessages((msgs) => _.sortBy(_.uniqBy([...olderFetchedMessages, ...msgs], 'id'), 'createdAt'));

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
    }, [chatMessages, chatId, limitToFetch, getOlderWSChatMessages]);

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

            const newerFetchedMessages = await getNewerWSChatMessages(chatMessages[chatMessages.length - 1], newmsglimitToFetch);
            if (newmsglimitToFetch > newerFetchedMessages.length) shouldFetchMoreNewMessages.current = false;
            // new Code
            setTimeout(() => {
                setChatMessages((msgs) => _.sortBy(_.uniqBy([...newerFetchedMessages, ...msgs], 'id'), 'createdAt'));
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
        } catch (err) {
            console.error('Error fetching newer messages:', err);
        } finally {
            isFetchingNewMsgs.current = false;
            setShowNewMsgLoader(false)
        }
    }, [chatMessages, chatId, newmsglimitToFetch, getNewerWSChatMessages]);
    useEffect(() => {
        console.log("searchded", chatMessages)
    }, [chatMessages]);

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

            <div id="containerElement" className={`${Styles.WSChatMessagesMainContainer} list`} ref={listInnerRef} style={{ scrollBehavior: 'smooth' }}>

                {shouldFetchMoreOldMessages.current &&
                    <>
                        <MessageSkeleton />
                        <MessageSkeleton />
                    </>
                }
                {chatMessages.length > 0 ? chatMessages.map((msg, index) => {
                    const dateToRender = formatMessageDate(msg?.createdAt);
                    const prevDate = formatMessageDate(chatMessages[index - 1]?.createdAt);
                    const lastSeenDate = userLastSeen?.lastSeenAt ? new Date(userLastSeen?.lastSeenAt) : null;
                    const isUnread = lastSeenDate && new Date(msg?.createdAt) > lastSeenDate;
                    const showUnreadDivider = isUnread && (index === 0 || new Date(chatMessages[index - 1]?.createdAt) <= lastSeenDate);

                    return (
                        <React.Fragment key={msg?.id}>
                            {prevDate !== dateToRender && <div className={Styles.DirectChatMainDate}>{dateToRender}</div>}
                            {showUnreadDivider && msg?.recipientId === currentUserId && <div className={Styles.DirectChatNewMessageNotification}>New</div>}
                            <WSChatMessage
                                senderId={msg?.createdBy}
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
                                addEmojiReactionOnWSMsg={addEmojiReactionOnWSMsg}
                                removeEmojiReactionOnWSMsg={removeEmojiReactionOnWSMsg}
                                createdAt={msg?.createdAt}
                                isTextEdited={msg?.isTextEdited}
                                replyMessage={msg?.replyMessage}
                                setWSMessageChatMessageReference={setWSMessageChatMessageReference}
                                handleDeleteMessage={handleDeleteMessage}
                                setEditMessage={setEditMessage}
                                workspaceId={'as'}
                                wsParticipants={wsParticipants}
                                setEditClicked={setEditClicked}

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
                        WsChatLastSeenSetHandler(currentUserId, searchedMessage?.businessId, chatId, true);
                        setChatMessages([]);
                    }}>
                    <small className="bg-danger small-text rounded-pill">{unSeenCount}</small>
                    <RiArrowDownLine />
                </button>
            )}
        </>
    );
};

