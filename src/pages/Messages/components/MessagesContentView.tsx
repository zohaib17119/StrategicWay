import React from "react";
import { Row } from "react-bootstrap";
import moment from "moment";
import InfiniteScroll from "react-infinite-scroll-component";
import SkeletonLoading from "src/components/SkeletonLoading";
import ChatsSkeletonLoader from "src/components/SkeltonLoaders/DirectMessagesAndSpacesLoader";
import ChatMessage from "src/components/ChatMessage";
import SpaceMemberView from "src/pages/Messages/components/SpacesMemberView";
import Styles from "../styles.module.scss";
import { useLocation } from "react-router-dom";


interface IMessagesContentViewProps {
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
  onMessageDelete?: Function;
  spaceMembers?: any;
  currentSpaceInfo?: any;
  toggleConfirmationPopup?: Function;
  onAddToTaskPress?: Function;
  setConfirmationPopupPrescribe?: any;
  info?: any;
  checkIsFileAttached?: boolean;
}
const MessagesContentView = ({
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
  onLikePress,
  onReplyEditPress,
  onMessageDelete,
  spaceMembers,
  currentSpaceInfo,
  toggleConfirmationPopup,
  onAddToTaskPress,
  setConfirmationPopupPrescribe,
  info,
  checkIsFileAttached,
}: IMessagesContentViewProps) => {
  const location = useLocation(); 
  switch (selectedOption) {
    case "message":
      let unreadMessageShown = false;
      return (
        <div
          id="containerElement"
          style={{
            height:
              info === "chat" && checkIsFileAttached
                ? "60vh"
                : info === "chat" && !checkIsFileAttached
                ? "64vh"
                : info !== "chat" && checkIsFileAttached
                ? "26vh"
                : info !== "chat" && !checkIsFileAttached
                ? "64vh"
                : "",
            overflow: "auto",
            display: "flex",
            flexDirection: "column-reverse",
            overflowAnchor: 'none'
          }}
          className={Styles.containerElement}
        >
        <InfiniteScroll
          dataLength={Object.keys(messages).reduce((acc, date) => acc + messages[date].length, 0)}
        next={() => {
          const lastChatDocument = Object.values(messages).reverse().flat().length && Object.values(messages).reverse().flat()[0];
          realtimeListenerReference(lastChatDocument?.createdAt);
          if ((Object.values(messages).flat().length - 1) > unReadMessageCount) {
            setUnReadMessageCount(0);
          }
        }}
        style={{ display: "flex", flexDirection: "column-reverse" , scrollbarWidth: "none"}} //To put endMessage and loader to the top.
        endMessage={
          Object.values(messages).flat().length >= 4 ? (
            <p className={Styles.loadingComMsg}>
              Yay! You have seen it all
            </p>
          ) : null
        }
        inverse={true}
        hasMore={hasMoreMessages}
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
          <SkeletonLoading
            loaded={isMessagesExist}
            loader={<ChatsSkeletonLoader />}
          >
            <Row ref={messagesRef}>
              {Object.keys(messages).length > 0 ? (
                Object.keys(messages).reverse().map((date, dateIndex) => (
                  <React.Fragment key={dateIndex}>
                    <div className={Styles.dateHeading}>
                      {date === moment().format("YYYY-MM-DD") ? "Today" : moment(date).format("MMM DD, YYYY")}
                    </div>
                    {messages[date].map((chat, index) => {
                      const isMine = chat?.from?._id == user?._id ? true : false;
                      const currentMessageIndex = Object.keys(messages)
                          .reverse()
                          .slice(0, dateIndex)
                          .reduce(
                            (acc, currentDate) => acc + messages[currentDate].length,
                            0
                          ) + index;

                        const shouldShowUnread = unReadMessageCount > 0 && !unreadMessageShown && currentMessageIndex === totalMessages - unReadMessageCount;

                        if (shouldShowUnread) unreadMessageShown = true;
                      return (
                        <React.Fragment key={index}>
                          {shouldShowUnread && (
                            <div
                              className={
                                location?.state?.info == "chat"
                                  ? Styles.newMessageCount
                                  : `${Styles.newMessageCount} ${Styles.messageCountAdjust}`
                              }
                            >
                              <div className="f20 c-secondary roboto-med redText" style={{position: "absolute" , top: "-13px", background: "white" , padding: "0 20px" ,right: "10px" }}>
                                New 
                              </div>
                            </div>
                          )}
                          <ChatMessage
                            user={user}
                            from={chat?.from}
                            to={chat?.to}
                            isMine={isMine}
                            text={isMine ? "sender" : "receiver"}
                            text_reply={chat?.messageId}
                            likes={chat?.likes}
                            chatId={chat?.id}
                            isChatEdited={chat?.isEdited}
                            isDeleted={chat?.isDeleted}
                            time="online"
                            text_description={chat?.text}
                            attachments={chat?.attachments}
                            user_time={moment(chat?.createdAt).format("h:mm a")}
                            likeCount={chat?.emotionCount}
                            businessId= {chat?.businessId}
                            createdBy={chat?.createdBy}
                            disableFormIfSubmit={disableFormIfSubmit}
                            onLikePress={(likeStatus, messageCollectionId) => {
                              if (!disableFormIfSubmit) {
                                onLikePress(
                                  likeStatus,
                                  messageCollectionId,
                                  chat
                                );
                              }
                            }}
                            onReplyPress={() => onReplyEditPress(chat, "reply")}
                            onEditMessagePress={() =>
                              onReplyEditPress(chat, "edit")
                            }
                            onDeleteMessagePress={() => onMessageDelete(chat)}
                            onAddTaskPress={() => onAddToTaskPress(chat)}
                          />
                        </React.Fragment>
                      );
                    })}
                  </React.Fragment>
                ))
              ) : (
                <span className={Styles.noChatFoundMessage}>No chats were found</span>
              )}
            </Row>
          </SkeletonLoading>
        </InfiniteScroll>
      </div>
      );
    default:
      return (
        <SpaceMemberView
          spaceInfo={spaceMembers}
          chatInfo={currentSpaceInfo}
          onSpaceMemberRemove={(member, index) => {
            toggleConfirmationPopup();
            setConfirmationPopupPrescribe("subspace", member, index);
          }}
        />
      );
  }
};

export default MessagesContentView;
