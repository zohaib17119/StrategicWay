export enum MessageType  {
  Direct = "direct-message",
  WorkSpace = "workspace",
  Subspace = "subspace"
}

export enum MessageLastActionType  {
  Direct = "direct-message",
  WorkSpace = "workspace",
  Created = "created",
}

export enum ChatType {
  Direct = "direct-chat"
} 

export enum EmojiCode {
  Like = "1F44D"
}

export enum MsgActivityMessage {
  UploadAttachment = "Attachment has been sent!",
  Deleted = "Message Deleted",
  Reacted = "Reaction Added to Message",
  UnReacted = "Reaction Removed from the Message",
  Edited = "Message Edited",
}

export enum ChatMessagesFetchingStatus {
  Fetching = 'fetching',
  FetchedAll = 'fetched-all',
  ToBeFetched = 'to-be-fetched'
}