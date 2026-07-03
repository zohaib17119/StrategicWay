import { ChatMessagesFetchingStatus, MessageLastActionType, MessageType } from "src/enums/messageEnum";
import { IUser } from "./auth";

interface IReply {
    _id: string,
    like: string[],
    reply: string,
    replyBy: IUser,
    createdAt?: string,
    user?: IUser,
}

export interface IChat {
    workspace: string,
    message: string,
    replies: IReply[],
    _id: string,
    user: IUser,
    createdAt: string,
    reply?: IReply[],
}

export interface IEmotions {
    [key: string]: string
}
export interface IDirectMessagesList {
    id: string,
    businessId: string,
    lastSentMessage: IDirectMessage,
    participants: string[],

    createdBy: string,
    updatedAt: number,
    createdAt: number,
}

export interface IDirectMessage {
    id: string,
    businessId: string,
    attachments: IAttachment[],
    chatId: string,
    emotionReactions: IEmotions,
    senderId: string,
    isDeleted: boolean,
    isTextEdited: boolean,
    readBy: string[],
    recipientId: string,
    text: string,

    videoAttachmentsData: IVideoAttachmentData[],
    audioAttachmentsData: IAudioAttachmentData[],
    fileAttachmentsData: IFileAttachmentData[],

    messageHash: string,
    messageType: MessageType.Direct,

    messageLastActionType: MessageLastActionType.Direct,
    replyMessage: IDirectChatReplyMessageReference,
    notificationMessage: string | null,
    activityMessage: string,

    createdAt: number,
    updatedAt: number,
    createdBy: string,
    clientCreatedAt?: number,
    clientOrder?: number,
    localStatus?: "pending" | "sent" | "failed",
}

export interface IDirectMessageEmotions {
    [key: string]: any
}

export interface IDirectChatReplyMessageReference {
    senderId: string,
    text: string,
    msgCreatedAtTime: number,
    attachments: string[],
    chatId: string,
    messageId: string,
}

export interface IDirectChatInfoData {
    previousMessageFetchingStatus: ChatMessagesFetchingStatus,
    newMessagesFetchingStatus: ChatMessagesFetchingStatus,
    isInitialMessagesFetched: boolean,
}
export interface IWsChatInfoData {
    previousMessageFetchingStatus: ChatMessagesFetchingStatus,
    newMessagesFetchingStatus: ChatMessagesFetchingStatus,
    isInitialMessagesFetched: boolean,
}


interface IAttachment {
    file: unknown,
    type: "audio" | "video" | "image" | "document"
}
``
interface IVideoAttachmentData {
    name: string,
    url: string,
}
interface IAudioAttachmentData {
    name: string,
    url: string,
}
interface IFileAttachmentData {
    name: string,
    url: string,
}

interface IDirectChatUserLastSeen {
    userId: string,
    businessId: string,
    lastSeenAt: number,
    isOnChatScreen: boolean,
    chatId: string,
    unSeenCount?: number,
}
interface IWSChatUserLastSeen {
    userId: string,
    businessId: string,
    lastSeenAt: number,
    isOnChatScreen: boolean,
    chatId: string,
    unSeenCount?: number,
}

export interface IDirectChatHandleEditMessagePayload {
    chatId: string,
    messageId: string,
    text: string
}

// workspace chat 
interface IWSChatList {
    id: string,
    businessId: string

    lastSentMessage: IWSMessage

    createdBy: string,
    updatedBy: string,
    updatedAt: number
}

export interface IWSChatDataList {
    _id: string,
    name: string
    photoUri: string
    lastMessageText: string
    createdAt: number
}

export interface IWSMessagesList {
    id: string,
    businessId: string,
    lastSentMessage: IWSMessage,
    participants: string[],
    createdBy: string,
    updatedAt: number,
    createdAt: number,
}
export interface IWSChatReplyMessageReference {
    senderId: string,
    text: string,
    msgCreatedAtTime: number,
    attachments: string[],
    chatId: string,
    messageId: string,
}

export interface IWSMessage {
    id: string,
    businessId: string,
    attachments: IAttachment[],
    chatId: string,
    emotionReactions: IEmotions,
    senderId: string,
    isDeleted: boolean,
    isTextEdited: boolean,
    readBy: string[],
    readByUserIds: string[],
    recipientId: string,
    text: string,

    videoAttachmentsData: IVideoAttachmentData[],
    audioAttachmentsData: IAudioAttachmentData[],
    fileAttachmentsData: IFileAttachmentData[],

    messageHash: string,
    messageType: MessageType.WorkSpace,

    messageLastActionType: MessageLastActionType.WorkSpace,
    replyMessage: IWSChatReplyMessageReference

    createdAt: any,
    updatedAt: any,
    clientCreatedAt?: number,
    createdBy: string,
}

export interface IWSChatReplyMessageReference {
    senderId: string,
    text: string,
    msgCreatedAtTime: number,
    attachments: string[],
    chatId: string,
    messageId: string,
}

export interface IWSChatHandleEditMessagePayload {
    chatId: string,
    messageId: string,
    text: string
}

// subspace

export interface ISubSpaceChatList {
    id: string,
    businessId: string,
    name: string,
    lastSentMessage: ISubSpaceMessage,
    participants: string[],
    workspaceId: string,
    createdBy: string,
    updatedAt: number,
    createdAt: number,
    type: "subspace",
    admins: string[]
}

export interface ISubSpaceMessage {
    id: string,
    businessId: string,
    attachments: IAttachment[],
    subspaceId: string,
    workspaceId: string,
    emotionReactions: IEmotions,
    senderId: string,
    isDeleted: boolean,
    isEdited: boolean,
    readBy: string[],
    readByUserIds: string[],
    recipientId: string,
    text: string,

    videoAttachmentsData: IVideoAttachmentData[],
    audioAttachmentsData: IAudioAttachmentData[],
    fileAttachmentsData: IFileAttachmentData[],

    messageHash: string,
    messageType: MessageType.Subspace,

    messageLastActionType: MessageLastActionType.Subspace,
    replyMessage: IWSChatReplyMessageReference

    createdAt: number,
    updatedAt: number,
    createdBy: string,
    clientCreatedAt?: number,
    localStatus?: "pending" | "sent" | "failed",
}
export interface ISubSpaceMessageProps {
    id: string,
    businessId: string,
    attachments: IAttachment[],
    subspaceId: string,
    workspaceId: string,
    emotionReactions: IEmotions,
    senderId: string,
    isDeleted: boolean,
    isEdited: boolean,
    readBy: string[],
    readByUserIds: string[],
    recipientId: string,
    text: string,
    messageId: string,
    videoAttachmentsData: IVideoAttachmentData[],
    audioAttachmentsData: IAudioAttachmentData[],
    fileAttachmentsData: IFileAttachmentData[],
    currentUserId: string,
    audioAttachments: any;
    videoAttachments: any;
    fileAttachments: any;
    wsParticipants: any;
    handleDelete: any;
    messageHash: string,
    messageType: MessageType.Subspace,

    messageLastActionType: MessageLastActionType.Subspace,
    replyMessage: IWSChatReplyMessageReference,
    setWSMessageChatMessageReference: Function,
    addEmojiReactionOnSPMsg: Function,
    removeEmojiReactionOnSPMsg: Function,
    createdAt: number,
    updatedAt: number,
    createdBy: string,
    setEditClicked: Function,
    clientCreatedAt?: number,
    localStatus?: "pending" | "sent" | "failed",
}
interface IAddEmojiReactionOnSPMsgPayload {
    emojiUniCode: string,
    workspaceId: string,
    subspaceId: string,
    messageId: string,
    userId: string
}

interface IRemoveEmojiReactionOnSPMsgPayload {
    emojiUniCode: string,
    workspaceId: string,
    subspaceId: string,
    messageId: string,
    userId: string
}
