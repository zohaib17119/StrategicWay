import { Accordion } from 'react-bootstrap'
import { IoChevronDown, IoChevronUp } from 'react-icons/io5'
import { FiLock } from 'react-icons/fi'
import Styles from "./styles.module.scss"
import RenderAvatar from 'src/components/common/RenderAvatar';
import IconButton from 'src/components/common/IconButton';
import { useDispatch } from 'react-redux';
import { AppDispatch, useAppSelector } from 'src/store';
import { useNavigate, useParams } from 'react-router';
import { useAuth } from 'src/hooks/useAuth';
import { checkpermissionFunction } from 'src/utils/checkpermissionFunction';
import { parseMentionsLastMsg } from 'src/utils/trimmer';
import { useMessages } from 'src/hooks/form/useMessages';
import { IWorkspaceDropdown } from 'src/types/workspace';
import { useEffect } from 'react';
import { formatSmartDate } from 'src/helper/helpers';
import { domainConfig } from 'src/hooks/useDomainConfig';
const WorkspaceDefaultLogo = domainConfig.logos.workspace

const GroupChat = ({ toggleAccordion, activeAccordion, totalUnread }) => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const { permission, user } = useAuth();
    const wsChatList = useAppSelector((state) => state.Chat.wsConversationSideBar)
    const unseencounts = useAppSelector((state) => state.Chat.WsChatLastSeenData)
    const params = useParams();
    const { getWsChatUnSeenMessageCount } = useMessages(null);

    const checkPermissionForWorkspaces = checkpermissionFunction(permission, "projects", user?.role_code)
    const checkPermissionForSpaces = checkpermissionFunction(permission, "spacesMessages", user?.role_code)
    useEffect(() => {
        wsChatList?.map((i) => {
            const alreadyFetchedCount = unseencounts[i?._id]?.alreadyFetchedCount == true ? true : false
            if (!alreadyFetchedCount) {
                getWsChatUnSeenMessageCount(user?._id, i?._id)
            }
        })
    }, [wsChatList])
    return (
        <Accordion.Item eventKey="workspace" className={Styles.accordionItem}>
            <Accordion.Header
                className={Styles.accordionHeader}
                onClick={() => {
                    if (checkPermissionForSpaces === "show" && checkPermissionForWorkspaces !== "lock") {
                        toggleAccordion('workspace');
                    }
                }}
            >
                <div className={Styles.accordionHeaderContent}>
                    <span>
                        {(checkPermissionForSpaces === "show" && checkPermissionForWorkspaces !== "lock") ?
                            `Spaces (${wsChatList.length})` :
                            "Spaces"
                        }

                    </span>
                    <div className="d-flex gap-1">
                        {totalUnread > 0 && (
                            <span className={Styles.unreadBadge}>{totalUnread}</span>
                        )}
                        <div className={Styles.accordionIcon}>
                            {(checkPermissionForSpaces === "show" && checkPermissionForWorkspaces !== "lock") ? (
                                activeAccordion === 'workspace' ? (
                                    <IoChevronUp className={Styles.chevronIcon} />
                                ) : (
                                    <IoChevronDown className={Styles.chevronIcon} />
                                )
                            ) : (checkPermissionForSpaces === "lock" || checkPermissionForWorkspaces === "lock") ? (
                                <IconButton
                                    icon={<FiLock className={`${Styles.lockIcon} mx-2 f15 c-gray`} />}
                                    content="Upgrade to get access"
                                    customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                                    tooltipPlacement="top"
                                />
                            ) : null}
                        </div>
                    </div>

                </div>
            </Accordion.Header>
            {(checkPermissionForSpaces === "show" && checkPermissionForWorkspaces !== "lock") && (
                <Accordion.Body className={Styles.accordionBody}>
                    <div className={Styles.messageList}>
                        {wsChatList?.length > 0 ? wsChatList?.map((msg: IWorkspaceDropdown, i) => {

                            // // Fetch unseen message count for this workspace
                            const listUnseenCount = unseencounts[msg?._id]?.unSeenCount

                            return (
                                <div key={i} className={Styles.messageItem} onClick={() => {
                                    // Check permissions before navigation
                                    if (checkPermissionForSpaces && checkPermissionForWorkspaces) {
                                        navigate(`/messages/workspaces/${msg?._id}`, {
                                            state: {
                                                info: 'groupChat',
                                                workspaceId: msg?._id,
                                                unReadMessageCount: 0,
                                            },
                                        });
                                    }
                                }}>
                                    <div className={Styles.messageAvatar}>
                                        <RenderAvatar
                                            size="xx-small"
                                            image={msg.photoUri ? msg.photoUri : WorkspaceDefaultLogo}
                                            name={msg.name}
                                            varaint='round'
                                        />
                                    </div>
                                    <div className={Styles.messageContent}>
                                        <div className={`${Styles.messageSender} d-flex justify-content-between`}>{msg.name}

                                            {listUnseenCount > 0 && <div className={`${Styles.unseencount} d-flex align-item-center justify-content-center`}>{listUnseenCount} </div>}
                                        </div>
                                        <div className={`${Styles.messageSubject} `}>
                                            {msg?.lastMessageText ? (
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <div className={Styles.UserMessage}>
                                                        {parseMentionsLastMsg(msg?.lastMessageText, 13).map((part: any, i: number) =>
                                                            part.type === 'mention' ? (
                                                                <span key={i} className="MentionTag">@{part.name}</span>
                                                            ) : (
                                                                <span key={i}>{part.content}</span>
                                                            )
                                                        )}

                                                    </div>
                                                    <div className={Styles.UserMessage}>
                                                        <span>
                                                            {formatSmartDate(msg?.createdAt)}
                                                        </span>
                                                    </div>
                                                </div>
                                            ) : null}
                                        </div>
                                    </div>
                                    {/* {chatData?.unSeenCount > 0 && (
                                    <div className={Styles.unreadCount}>{chatData?.unSeenCount}</div>
                                )} */}
                                </div>
                            )
                        }) : null}
                    </div>
                </Accordion.Body>
            )}
        </Accordion.Item>
    )
}

export default GroupChat