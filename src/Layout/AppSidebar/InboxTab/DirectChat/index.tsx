import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Accordion } from 'react-bootstrap'
import { IoChevronDown, IoChevronUp } from 'react-icons/io5'
import Styles from "./styles.module.scss"
import RenderAvatar from 'src/components/common/RenderAvatar';
import { useNavigate } from 'react-router';
import { RootState, useAppSelector } from 'src/store';
import { useAuth } from 'src/hooks/useAuth';
import { useSelector } from 'react-redux';
import { ChatType } from 'src/enums/messageEnum';
import { useMessages } from 'src/hooks/form/useMessages';
import { FileStorage } from 'src/Services/FileStorage.service';
import { parseMentionsLastMsg } from 'src/utils/trimmer';
import { usePresence } from 'src/hooks/usePresence';
import { IPresenceInfo, IPresenceResponseData } from 'src/types/presence';
import { subscribeToUserPresence } from 'src/Services/firebase.service';
import _ from 'lodash';
import { formatSmartDate } from 'src/helper/helpers';
import { UserPresenceStatus } from 'src/components/Presence';
import CreateNewDirectChatModal from './CreateNewDirectChatModal'

function DirectChat({ toggleAccordion, activeAccordion, totalUnread }) {
    const containerRef = useRef(null);
    const navigate = useNavigate();
    const { user, loginStatus: status, userProfiles, fetchAssociationsByIdsIfMissing } = useAuth();
    const unSeenCount = useAppSelector((state) => state.Chat?.directChatLastSeenData);
    const directMessageList = useSelector((state: RootState) => state.Chat.directConversationSideBar);
    const { getDirectChatUnSeenMessageCount } = useMessages(null);
    const [startNew, setStartNew] = useState(false)
    const {
        setUserPresenceStatus,
        store: { presenceInfo },
    } = usePresence();

    // Handle presence subscription for current user
    const presenceId = `${user?._id}-${user?.businessId}`;
    const existingUserPresence = _.find(
        presenceInfo,
        (data: IPresenceInfo) => data.presenceId === presenceId
    );


    return (
        <>
        <CreateNewDirectChatModal
        show={startNew} 
        onHide={()=>{setStartNew(false)}}
        // selectedParticipants, setSelectedParticipants, unNecessaryUsers 
        />
        <Accordion.Item eventKey="direct" className={Styles.accordionItem}>
            <Accordion.Header
                className={Styles.accordionHeader}
                onClick={() => toggleAccordion('direct')}
                >
                <div className={Styles.accordionHeaderContent}>
                    <span>
                        Direct Messages ({directMessageList.length})

                    </span>
                    <div className="d-flex gap-1">
                        {totalUnread > 0 && (
                            <span className={Styles.unreadBadge}>{totalUnread}</span>
                        )}
                        <div className={Styles.accordionIcon}>
                            {activeAccordion === 'direct' ? (
                                <IoChevronUp className={Styles.chevronIcon} />
                            ) : (
                                <IoChevronDown className={Styles.chevronIcon} />
                            )}
                        </div>
                    </div>

                </div>
            </Accordion.Header>
            <Accordion.Body className={Styles.accordionBody}>
                <div>
                    <button onClick={()=>{setStartNew(true)}} style={{fontSize:"16px"}} className={`${Styles.startnew} d-flex align-items-center w-100`}>
                        <span className='ps-2 pe-3' style={{fontSize:"28px"}}>+</span> Start New
                    </button>
                    
                </div>
                <div className={Styles.messageList}>
                    {directMessageList.map((elem, i) => {
                        const membersKeys = elem?.participants && Object?.keys(elem?.participants);
                        const chatInfo = membersKeys?.length && elem?.participants[membersKeys[0]];
                        const chatMateId = elem?.participants?.find((id) => id !== user?._id);
                        const lastSentMessage = elem.lastSentMessage;
                        const unSeenCount = useAppSelector((state) => state.Chat?.directChatLastSeenData[elem?.id]?.unSeenCount);

                        const chatMateData = useMemo(() =>
                            userProfiles?.find((u) => u?._id === chatMateId),
                            [userProfiles, chatMateId]
                        );

                        const username = useMemo(() =>
                            `${chatMateData?.firstName || ""} ${chatMateData?.lastName || ""}`.trim(),
                            [chatMateData?.firstName, chatMateData?.lastName]
                        );

                        const imageUrl = useMemo(() =>
                            FileStorage.userProfileGet(user?.businessId, chatMateId),
                            [user?.businessId, chatMateId]
                        );

                        // Get chat mate's presence status
                        const chatMatePresenceId = `${chatMateId}-${user?.businessId}`;
                        const chatMatePresence = _.find(
                            presenceInfo,
                            (data: IPresenceInfo) => data.presenceId === chatMatePresenceId
                        );

                       
                        useEffect(() => {
                            if (!userProfiles?.length || !chatMateId || chatMateId === "") return;
                            fetchAssociationsByIdsIfMissing([chatMateId]);
                        }, [chatMateId, userProfiles, fetchAssociationsByIdsIfMissing]);

                        // Fetch unseen message count
                        useEffect(() => {
                            if (!elem?.id || !user?._id || unSeenCount >= 0) return;
                            getDirectChatUnSeenMessageCount(user?._id, elem?.id);
                        }, [elem?.id, user?._id, unSeenCount, getDirectChatUnSeenMessageCount]);

                        return (
                            <div key={i} className={Styles.messageItem} onClick={() =>
                                navigate(`/messages/direct/${elem?.id}`, {
                                    state: {
                                        chatType: ChatType.Direct,
                                        to: chatInfo?._id,
                                        isChatInfoAvailable: true,
                                        currentDirectChat: elem
                                    },
                                })
                            }>
                                <div className={Styles.messageAvatar}>
                                    <RenderAvatar
                                        size="xx-small"
                                        image={imageUrl}
                                        name={username}
                                        varaint='round'
                                    />
                                    {<>
                                    <div className='d-flex justify-content-end' style={{marginTop:"-6px"}}>
                                                        <UserPresenceStatus userId={chatMateId} businessId={user?.businessId} fetchFromReduxOnly={false} showOfflineSymbol={true} />
                                    </div>
                                    
                                        </>
                                    }
                                </div>
                                <div className={Styles.messageContent}>
                                    <div className={Styles.messageSender}>{username}
                                        {unSeenCount > 0 && (
                                            <div className={Styles.unreadCount}>{unSeenCount}</div>
                                        )}

                                    </div>
                                    <div className={Styles.messageSubject}>
                                        <div className="d-flex justify-content-between w-100 align-items-center">
                                            {lastSentMessage ? (
                                                <div className={`${Styles.UserMessage} d-flex justify-content-between`}>
                                                    {parseMentionsLastMsg(lastSentMessage?.text, 13).map((part: any, i: number) =>
                                                        part.type === 'mention' ? (
                                                            <span key={i} className="MentionTag">@{part.name}</span>
                                                        ) : (
                                                            <span key={i}>{part?.content}</span>
                                                        )
                                                    )}
                                                </div>
                                            ) : null}
                                            <div className={`${Styles.UserMessage} ${!lastSentMessage && 'pb-3'}`}>
                                                <span>
                                                    {lastSentMessage && formatSmartDate(lastSentMessage?.updatedAt || lastSentMessage?.createdAt)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                            </div>
                        )
                    })}
                </div>
            </Accordion.Body>
        </Accordion.Item>
        </>
    )
}

export default DirectChat