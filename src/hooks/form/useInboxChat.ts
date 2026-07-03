// ** Third Party Imports
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup/dist/yup";
import { toast } from "react-toastify";
// ** Store Imports
import { useDispatch } from "react-redux";

// ** Types import
import { AppDispatch } from "../../store";

import { v4 as uuid } from "uuid";

// Types

export interface ISPtMsgSendHandlerPayload {
  text: string,
  attachments: IAttachment[],
  senderId: string,
  recipientId: string,
  subspaceId: string,
  workspaceId: string,
  businessId: string,
  replyMessage: IWSChatReplyMessageReference,
  videoAttachments,
  audioAttachments,
  fileAttachments,
  clientCreatedAt?: number,
  clientMessageId?: string
}



// ** Actions Imports
import {
  getInboxChats,
  getChatGroups,
  getCurrentUserChat,
  getMyWorkspaces,
  getCurrentWorkspaceFolderInfo,
  getCurrentWorkspaceGroupMembersInfo,
  getCurrentSubSpaceGroupMembersInfo,
  addMessageOfChat,
  editMessageOfChat,
  addLikeToMessageInChat,
  updateSubspaceAction,
  saveUserForOneToOneChat,
} from "src/store/apps/inboxChat";
import { uploadMultipleAttachmentsToServer, uploadToS3 } from "src/utils/s3";
import { subspaceSchema, workspaceSchema } from "src/schema";
import { Pagination } from "src/types/api";
import { useFireStore } from "src/hooks/useFirestore";
import { sendUserNotificationAction } from "src/store/apps/notification";
import { SendMessageToUsers } from "src/types/notification";
import uniq from "lodash/uniq";
import { IAttachment, IAudioAttachmentData, IWSChatReplyMessageReference, IDirectChatReplyMessageReference, IDirectChatUserLastSeen, IWSMessage, IDirectMessage, IFileAttachmentData, IVideoAttachmentData, ISubSpaceChatList, ISubSpaceMessage } from "src/types/chat";
import { MessageLastActionType, MessageType, MsgActivityMessage } from "src/enums/messageEnum";
import { truncateText } from "src/utils/text";
import { getSyncedNow } from "src/utils/timeSync";
import { useAuth } from "../useAuth";

const defaultValuesAddSubspace = {
  workspace: "",
  subspaceName: "",
  subspaceMembers: "",
};
const defaultValuesUpdateSubspace = {
  subspaceMembers: "",
};
const defaultValuesAddWorkspaceDocument = {
  workspace: "",
  folder: "",
  file: "",
};

interface Conversation {
  admins: string[];
  businessId: string;
  id: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  lastSentMessage: string;
  lastSentSubspaceMessage: string;
  members: Object;
  membersId: any[];
  type: string;
  chatName: string;
  workspaceId?: string;
  subSpaceId?: string;
  fileId?: string;
  resourceGroupId?: string;
  liveRoomId?: string;
}

export const useInboxChat = () => {
  // ** Hook
  const navigate = useNavigate();
  const params = useParams();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useAuth();


  const {
    fireStore,
    subscribeToRealtimeUpdatesWithPaginationInFireStore,
    getDataFromFireStore,
    addDataInFireStore,
    updateDataInFireStore,
    upsertDataInFirestore,
    deleteDataInFireStore,
    query,
    collection,
    getDocs,
    where,
    addDataWithCustomIdInFireStore,
  } = useFireStore();



  const subSpaceAdd = useForm({
    defaultValues: defaultValuesAddSubspace,
    mode: "onChange",
    resolver: yupResolver(subspaceSchema.add),
  });
  const subSpaceEdit = useForm({
    defaultValues: defaultValuesUpdateSubspace,
    mode: "onChange",
    resolver: yupResolver(subspaceSchema.update),
  });
  const workspaceDocumentAdd = useForm({
    defaultValues: defaultValuesAddWorkspaceDocument,
    mode: "onChange",
    resolver: yupResolver(workspaceSchema.add),
  });

  const getAllInboxChats = async (params: any, pagination: Pagination) => {
    return dispatch(getInboxChats({ params, pagination }));
  };
  const getAllGroups = async (pagination: Pagination) => {
    dispatch(getChatGroups({ pagination }));
  };
  const getInboxChatById = async (params: any, pagination: Pagination) => {
    const { payload } = await dispatch(
      getCurrentUserChat({ params, pagination })
    );

    return payload?.data?.chatInbox;
  };
  const getWorkspaces = async () => {
    const { payload } = await dispatch(getMyWorkspaces(null));

    return payload?.data?.result;
  };
  const getWorkspaceGroupMembersInfoById = async (params: any) => {
    const { payload } = await dispatch(
      getCurrentWorkspaceGroupMembersInfo(params)
    );

    return payload?.data?.result?.length > 0 ? payload?.data?.result[0] : [];
  };
  const getWorkspaceFolderInfoById = async (params: any) => {
    const { payload } = await dispatch(getCurrentWorkspaceFolderInfo(params));
    return payload?.data?.length > 0 ? payload?.data : [];
  };
  const getSubSpaceGroupMembersInfoById = async (params: any) => {
    const { payload } = await dispatch(
      getCurrentSubSpaceGroupMembersInfo(params)
    );

    return payload?.data?.subspaceDetail;
  };
  const getGroupInfoById = async (params: any) => {
  };
  const addMessage = async (data: any) => {
    const { payload } = await dispatch(addMessageOfChat({ ...data }));

    return payload?.data?.chatInbox;
  };
  const editMessage = async (data: any, chatId: any) => {
    const { payload } = await dispatch(
      editMessageOfChat({ payload: data, id: chatId })
    );

    return payload?.data?.chatInbox;
  };
  const addMessageLike = async (data: any) => {
    const { payload } = await dispatch(addLikeToMessageInChat({ ...data }));

    return payload?.data?.chatInbox;
  };
  const createSubSpace = async (
    createSubSpacePayload: ISubSpaceChatList,
  ) => {

    try {

      return addDataWithCustomIdInFireStore(
        createSubSpacePayload,
        `tenants/${user?.businessId}/workspace-chats/${createSubSpacePayload.workspaceId}/subspaces`,
        createSubSpacePayload.id
      );

    } catch (error) {
      console.log("============API_ERROR===============");
    }


  };


  const updateSubSpace = async (payload: any, isNavigate: boolean) => {
    dispatch(updateSubspaceAction({ ...payload })).then(({ payload }: any) => {
      try {
        if (payload?.statusCode == "10001") return;
        if (isNavigate) {
          navigate(`/messages/group/${params?.id}`, {
            state: {
              info: "subSpaceChat",
              workspaceId: location?.state?.workspaceId,
            },
          });
          getAllGroups({ page: 1, limit: 10 });
        }
      } catch (error) {
        console.log("============API_ERROR===============");
      }
    });
  };
  const deleteSubSpace = async (currentInboxUser: any) => {
    const currentSpaceInfo = currentInboxUser;
    const remainingSubSpacesInfo = currentSpaceInfo?.subSpaces?.filter(
      (subspace) => subspace?.subSpaceId !== params?.id
    );
    const updatedPayloadForSpace = {
      ...currentSpaceInfo,
      workspaceId: currentSpaceInfo?.workspaceId?._id
        ? currentSpaceInfo?.workspaceId?._id
        : currentSpaceInfo?.workspaceId,
      subSpaces: remainingSubSpacesInfo,
    };
    await updateDataInFireStore(
      currentSpaceInfo?.id,
      updatedPayloadForSpace,
      "chat"
    );
    await deleteDataInFireStore(params?.id, "chat");
    toast.success("Subspace deleted successfully");
    navigate("/");
  };
  const messageDeleteHandler = async (
    selectedMessage: any,
    collectionId: any
  ) => {
    const messageEditObject = {
      isDeleted: true,
    };
    await updateDataInFireStore(
      selectedMessage?.id,
      messageEditObject,
      `chat/${collectionId ? collectionId : params?.id}/messages`
    );
    const updateMessageInChat = {
      updatedAt: new Date().toISOString(),
      lastSentMessage: "Message was deleted",
    };
    await updateDataInFireStore(
      collectionId ? collectionId : params?.id,
      updateMessageInChat,
      "chat"
    );
  };
  const initiateChatIfNeeded = async (
    userId: string,
    isNavigate: boolean = true,
    createOwnChat: boolean = false
  ): Promise<void> => {
    const existingChat = await isDirectChatExist(
      user?._id,
      userId,
      createOwnChat
    );
    if (existingChat) {
      dispatch(saveUserForOneToOneChat(existingChat));
      if (isNavigate) {
        navigate(`/messages/direct/${existingChat?.id}`, {
          state: { info: "chat", to: userId },
        });
        return;
      } else {
        return existingChat;
      }
    }

    // If no existing chat, create a new chat document
    createNewChat(user?._id, userId, isNavigate, createOwnChat);
  };
  const isDirectChatExist = async (
    user1Id: string,
    user2Id: string,
    createOwnChat: boolean
  ): Promise<any> => {
    const chatRef = collection(fireStore, "chat");
    let existingChatQuery: any;
    if (createOwnChat) {
      existingChatQuery = query(
        chatRef,
        where("members", "==", {
          [user1Id]: true,
        }),
        where("type", "==", "direct")
      );
    } else {
      existingChatQuery = query(
        chatRef,
        where(`members.${user1Id}`, "==", true),
        where(`members.${user2Id}`, "==", true),
        where("type", "==", "direct")
      );
    }
    const existingChatSnapshot = await getDocs(existingChatQuery);

    if (existingChatSnapshot.empty) {
      return false;
    }
    const existingChatDoc = existingChatSnapshot?.docs[0];
    return {
      id: existingChatDoc?.id,
      // @ts-ignore
      ...existingChatDoc?.data(),
    } as Conversation;
  };
  const createNewChat = async (
    user1Id: string,
    user2Id: string,
    isNavigate: boolean = true,
    createOwnChat: boolean = false
  ): Promise<void> => {
    let payload: Conversation = {
      admins: [],
      id: "",
      businessId: user?.businessId,
      createdBy: user?._id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastSentMessage: "",
      lastSentSubspaceMessage: "",
      members: { [user?._id]: true, [user2Id]: true },
      membersId: createOwnChat ? [user?._id] : [user?._id, user2Id],
      type: "direct",
      chatName: "",
      workspaceId: "",
      fileId: "",
      resourceGroupId: "",
      liveRoomId: "",
    };
    let result = await addDataInFireStore(payload, "chat");
    if (result && result?.id) {
      const updatedData = {
        ...payload,
        id: result?.id, // Add the generated ID to the data
      };
      await updateDataInFireStore(result?.id, updatedData, "chat");
      dispatch(saveUserForOneToOneChat(updatedData));
      if (isNavigate) {
        navigate(`/messages/direct/${result?.id}`, {
          state: { info: "chat", to: user2Id },
        });
      } else {
        return result;
      }
    }
  };
  const getSpaceDetail = async (spaceId, spaceType) => {
    const docRef = query(
      collection(fireStore, "chat"),
      where(spaceType == "workspace" ? "workspaceId" : "id", "==", spaceId),
      where("type", "==", spaceType)
    );
    const spaceInfo = await getDataFromFireStore(docRef);
    return spaceInfo;
  };
  const realtimeChatListHandler = async (
    collectionRef,
    queries,
    setHasMoreChatListItems
  ) => {
    const unsubscribe = subscribeToRealtimeUpdatesWithPaginationInFireStore(
      collectionRef,
      queries,
      true,
      "",
      (chatList) => {
        if (!chatList || chatList.length === 0) {
          setHasMoreChatListItems(false);
          return;
        }
        dispatch(getInboxChats(chatList));
      }
    );

    return () => {
      unsubscribe();
    };
  };
  const realtimeGroupListHandler = async (
    collectionRef,
    queries,
    setHasMoreChatListItems
  ) => {
    const unsubscribe = subscribeToRealtimeUpdatesWithPaginationInFireStore(
      collectionRef,
      queries,
      true,
      "",
      (chatList) => {
        if (!chatList || chatList.length === 0) {
          setHasMoreChatListItems(false);
          return;
        }
        dispatch(getChatGroups(chatList));
      }
    );
    return () => {
      unsubscribe();
    };
  };
  const realtimeMessageHandler = async (
    collectionRef,
    queries,
    innerDataFetching,
    messageId,
    setChatMessages,
  ) => {
    const unsubscribe = subscribeToRealtimeUpdatesWithPaginationInFireStore(
      collectionRef,
      queries,
      innerDataFetching,
      messageId,
      (messages: any[]) => {
        if (messages?.length == 0) {
          return setChatMessages((currentMessages) => currentMessages);
        } else if (messages?.length > 0) {
          // Group messages by date
          const groupedMessages = {};
          messages.forEach((message) => {
            const messageDate = new Date(message.createdAt).toDateString();
            if (!groupedMessages[messageDate]) {
              groupedMessages[messageDate] = [];
            }
            groupedMessages[messageDate].push(message);
          });
          // Sort messages within each date group
          for (const date in groupedMessages) {
            groupedMessages[date].sort(
              // @ts-ignore
              (a: any, b: any) => new Date(a.createdAt) - new Date(b.createdAt)
            );
          }
          // Update chat messages state
          setChatMessages((currentMessages) => {
            const newMessages = { ...currentMessages };
            for (const [date, messages] of Object.entries(groupedMessages)) {
              if (newMessages[date]) {
                // Merge new messages into existing date group, replacing any existing messages with the same ID
                const existingMessagesMap = new Map(
                  newMessages[date].map((msg) => [msg.id, msg])
                );
                // @ts-ignore
                messages.forEach((msg) => existingMessagesMap.set(msg.id, msg));
                newMessages[date] = Array.from(
                  existingMessagesMap.values()
                ).sort(
                  (a: any, b: any) =>
                    // @ts-ignore
                    new Date(a.createdAt) - new Date(b.createdAt)
                );
              } else {
                // Create a new date group
                newMessages[date] = messages;
              }
            }
            // Sort the dates
            const sortedDates = Object.keys(newMessages).sort(
              // @ts-ignore
              (a, b) => new Date(b) - new Date(a)
            );
            const sortedMessages = {};
            sortedDates.forEach((date) => {
              sortedMessages[date] = newMessages[date];
            });
            return sortedMessages;
          });
        }
      }
    );
    return unsubscribe;
  };
  const messagesHandler = async (
    message: string,
    attachments: any[],
    uploadFilesPathway: string,
    preferenceOfMessage: string,
    selectedMessage: any,
    chatInboxInfo: string,
    toUserId: string,
    groupId: string | undefined,
    groupChatMembers: any[],
    room?: string,
    workSpaceName?: string,
    unReadMessageCount?: number,
    workspaceId?: number,
  ) => {
    if (message === "" && !attachments?.length) return;

    let saveAttachments: any[] | undefined;
    if (attachments?.length) {
      saveAttachments = await uploadAttachmentsToServer(
        // @ts-ignore
        attachments,
        uploadFilesPathway
      );
    }

    const currentUserId = user?._id;
    const isGroupChat = chatInboxInfo === "groupChat";
    const isSubSpaceChat = chatInboxInfo === "subSpaceChat";

    const createMessageObject = () => {
      const messageObject: any = {
        attachments: [],
        isEdited: false,
        chatId: groupId || params?.id,
        messageId: preferenceOfMessage === "reply" ? selectedMessage : null,
        emotionCount: 0,
        createdBy: currentUserId,
        businessId: user?.businessId,
        isDeleted: false,
        readByCount: 0,
        readBy: {
          [toUserId]: false,
          [currentUserId]: true,
        },
        createdAt: new Date().toISOString(),
        id: "",
        from: currentUserId,
        type: preferenceOfMessage === "reply" ? "reply" : "chat",
      };
      if (isGroupChat || isSubSpaceChat) {
        delete messageObject.to;
        const result = groupChatMembers?.reduce((acc, obj) => {
          acc[obj?._id] = obj?._id === currentUserId;
          return acc;
        }, {});
        messageObject["groupId"] = groupId || params?.id;
        messageObject["readBy"] = result;
      } else {
        messageObject["to"] = toUserId;
      }

      if (message !== "") {
        messageObject["text"] = message;
      }

      if (saveAttachments?.length > 0) {
        messageObject["attachments"] = saveAttachments;
      }

      return messageObject;
    };

    if (preferenceOfMessage === "edit") {
      const messageEditObject: any = {
        isEdited: true,
      };

      if (isGroupChat || isSubSpaceChat) {
        messageEditObject["groupId"] = groupId || params?.id;
      }

      if (message !== undefined && message !== "") {
        messageEditObject["text"] = message;
      }

      if (saveAttachments?.length > 0) {
        messageEditObject["attachments"] = saveAttachments;
      }

      await updateDataInFireStore(
        selectedMessage?.id,
        messageEditObject,
        `chat/${groupId || params?.id}/messages`
      );

      const updateMessageInChat = {
        updatedAt: new Date().toISOString(),
      };

      await updateDataInFireStore(
        groupId || params?.id,
        updateMessageInChat,
        "chat"
      );
    } else {
      const messageObject = createMessageObject();

      if (isGroupChat || isSubSpaceChat) {

        const notificationUsers = groupChatMembers?.map((user) => user?._id);
        const currentUsersForNotification = notificationUsers?.findIndex(
          (userInfo) => userInfo?._id == currentUserId
        );

        if (currentUsersForNotification !== -1) {
          notificationUsers?.splice(currentUsersForNotification, 1);
        }

        const usersToReceiveNotification = [...new Set(notificationUsers)];

        const data: SendMessageToUsers = {
          userIds: usersToReceiveNotification,
          type: chatInboxInfo,
          title: `New Message`,
          notificationMessage: `has sent a message`,
          body: saveAttachments?.length > 0 ? "Attachment" : message,
          isInApp: true,
          isPush: true,
          isSilent: true,
          inAppRedirect: `/messages/group/${room}`,
          icon: "",
          sound: "",
          state: {
            info: "groupChat",
            workspaceId,
            unReadMessageCount,
          },
          click_action: "",
        };

        dispatch(sendUserNotificationAction(data));
      } else if (toUserId !== user?._id) {
        const data: SendMessageToUsers = {
          userIds: [toUserId],
          type: "direct",
          title: `New Message`,
          notificationMessage: `has sent a message`,
          body: saveAttachments?.length > 0 ? "Attachment" : message,
          isInApp: true,
          isPush: true,
          isSilent: true,
          icon: "",
          sound: "",
          inAppRedirect: `/messages/direct/${room}`,
          click_action: "directChat",
          state: {
            info: "chat",
            to: user?._id,
            unReadMessageCount,
          },
        };
        dispatch(sendUserNotificationAction(data));
      } else {
        const data: SendMessageToUsers = {
          userIds: [toUserId],
          type: 'direct',
          title: `${user?.firstName} ${user?.lastName} has sent a message`,
          body: saveAttachments?.length > 0 ? "Attachment" : message,
          isInApp: true,
          isPush: true,
          isSilent: true,
          icon: "",
          sound: "",
          click_action: ""
        };

        dispatch(sendUserNotificationAction(data));
      }

      await addDataInFireStore(
        messageObject,
        `chat/${groupId || params?.id}/messages`
      );

      const updateMessageInChat = {
        lastSentMessage: saveAttachments?.length > 0 ? "Attachment" : message,
        updatedAt: new Date().toISOString(),
      };

      await updateDataInFireStore(
        groupId || params?.id,
        updateMessageInChat,
        "chat"
      );
    }
  };
  const reactionHandler = async (likeStatus, messageCollectionId, chat, id, unReadMessageCount?: any) => {
    const FilterWorkspacePeoples = uniq([chat?.to?._id, chat?.from?._id]).filter((el) => el !== user?._id)
    const RedirectUser = uniq([chat?.to?._id, chat?.from?._id]).filter((el) => el === user?._id)
    if (likeStatus) {
      const updateMessageInChat = {
        updatedAt: new Date().toISOString(),
      };
      let updateEmotionInMessage = {
        emotionCount: chat?.emotionCount - 1,
      };
      await deleteDataInFireStore(
        messageCollectionId,
        `chat/${id ? id : params?.id}/messages/${chat?.id}/message-emotion`
      );
      await updateDataInFireStore(
        id ? id : params?.id,
        updateMessageInChat,
        "chat"
      );
      await updateDataInFireStore(
        chat?.id,
        updateEmotionInMessage,
        `chat/${id ? id : params?.id}/messages`
      );
    } else {
      const messageEmotionObject = {
        chatId: chat?.id,
        userId: user?._id,
        groupId: location?.state?.info == "chat" ? "" : chat?.id,
        emotion: "like",
        type: "emotion",
        isDeleted: false,
      };
      let updateEmotionInMessage = {
        emotionCount: chat?.emotionCount + 1,
      };
      let result = await addDataInFireStore(
        messageEmotionObject,
        `chat/${id ? id : params?.id}/messages/${chat?.id}/message-emotion`
      );
      const updateMessageInChat = {
        updatedAt: new Date().toISOString(),
      };
      await updateDataInFireStore(
        id ? id : params?.id,
        updateMessageInChat,
        "chat"
      );
      await updateDataInFireStore(
        chat?.id,
        updateEmotionInMessage,
        `chat/${id ? id : params?.id}/messages`
      );
      const data: SendMessageToUsers = {
        userIds: FilterWorkspacePeoples,
        type: "notification",
        title: `New Like`,
        notificationMessage: `has liked a message`,
        body: `has liked a message`,
        isInApp: true,
        isPush: true,
        isSilent: true,
        icon: "",
        sound: "",
        inAppRedirect: `/messages/direct/${chat?.chatId}`,
        click_action: "directChat",
        state: {
          info: "chat",
          to: RedirectUser,
          unReadMessageCount,
        },
      };

      dispatch(sendUserNotificationAction(data));
    }
  };
  const uploadAttachmentsToServer = async (
    uploadAttachments: [],
    uploadFilesPathway: string
  ): Promise<[]> => {
    let attachments = [],
      uploadedAsset;
    try {
      const result = uploadAttachments?.map(async (attachment, index) => {
        // @ts-ignore
        delete attachment?.id
        uploadedAsset = await uploadToS3(attachment, uploadFilesPathway).then(
          (res) => res.data.source
        );

        const fileInfo = uploadedAsset

          ?.split(/[#?]/)[0]
          .split(".")
          .pop()
          .trim();
        attachments?.push({
          url: uploadedAsset,
          type: String(fileInfo).toLowerCase(),
          // @ts-ignore
          name: attachment?.name,


        });
      });
      await Promise.all(result);
      // @ts-ignore
      return attachments;
    } catch (error) {
      return error;
    }
  };
  const removeMemberFromSubspace = async (
    groupChatMembers,
    toggleConfirmationPreference,
    currentInboxUser,
    setGroupChatMembers
  ) => {
    const currentGroupChatMembers = { ...groupChatMembers };
    const currentGroupMembers = [...groupChatMembers?.membersId];
    currentGroupMembers?.splice(toggleConfirmationPreference?.index, 1);
    currentGroupChatMembers["membersId"] = currentGroupMembers;
    const participants = [];
    const resultParticipantIds = currentGroupMembers?.map(
      (participant, index) => {
        participants.push(participant?._id);
      }
    );
    await Promise.all(resultParticipantIds);
    const cloneCurrentSubSpacesInfo = [...currentInboxUser?.subSpaces];
    const getCurrentSubspace = cloneCurrentSubSpacesInfo?.filter(
      (info) => info?.subSpaceId == params?.id
    );
    const getCurrentSubspaceIndex = cloneCurrentSubSpacesInfo?.findIndex(
      (info) => info?.subSpaceId == params?.id
    );
    let selectedSubspaces =
      getCurrentSubspace?.length > 0 ? getCurrentSubspace[0] : {};
    selectedSubspaces = {
      ...selectedSubspaces,
      memberCount: participants?.length,
    };
    cloneCurrentSubSpacesInfo?.splice(
      getCurrentSubspaceIndex,
      1,
      selectedSubspaces
    );
    const firebaseWorkspacePayload = {
      subSpaces: cloneCurrentSubSpacesInfo,
      updatedAt: new Date().toISOString(),
    };
    const firebasePayload = {
      membersId: participants,
      updatedAt: new Date().toISOString(),
    };
    await updateDataInFireStore(
      currentInboxUser?.id,
      firebaseWorkspacePayload,
      `chat`
    );
    await updateDataInFireStore(params?.id, firebasePayload, `chat`);
    setGroupChatMembers(currentGroupChatMembers);
    toast.success("Subspace updated successfully");
  };
  const getUnReadMessages = async (chatId: any) => {
    const getUnReadMessageCountQuery = query(
      collection(fireStore, `chat/${chatId}/messages`),
      where(`readBy.${user?._id}`, "==", false)
    );
    const unReadMessageCount = await getDataFromFireStore(
      getUnReadMessageCountQuery
    );
    return unReadMessageCount;
  };


  // direct chat
  const directMsgSendHandler = async (
    text: string,
    attachments: IAttachment[],
    senderId: string,
    recipientId: string,
    chatId: string,
    businessId: string,
    replyMessage: IDirectChatReplyMessageReference,
    
    videoAttachments,
    audioAttachments,
    fileAttachments,
    notificationMessage
  ) => {

    let videoAttachmentsData: IVideoAttachmentData[] = [];
    let audioAttachmentsData: IAudioAttachmentData[] = [];
    let fileAttachmentsData: IFileAttachmentData[] = [];

    if (videoAttachments?.length) {
      const videoUploadPath = `businessId:${businessId}/chatId:${chatId}/video`;
      videoAttachmentsData = await uploadMultipleAttachmentsToServer(videoAttachments, videoUploadPath) as IVideoAttachmentData[];
    }

    if (audioAttachments?.length) {
      const audioUploadPath = `businessId:${businessId}/chatId:${chatId}/audio`;
      audioAttachmentsData = await uploadMultipleAttachmentsToServer(audioAttachments, audioUploadPath) as IAudioAttachmentData[];
    }

    if (fileAttachments?.length) {
      const fileUploadPath = `businessId:${businessId}/chatId:${chatId}/file`;
      fileAttachmentsData = await uploadMultipleAttachmentsToServer(fileAttachments, fileUploadPath) as IFileAttachmentData[];
    }

    // decide action



    if (text === "" && !videoAttachmentsData?.length && !audioAttachmentsData?.length && !fileAttachmentsData?.length) return;
    const uniqueId = uuid()
    let activityMessage: string
    if (text) {
      activityMessage = truncateText(text, 10)
    } else {
      activityMessage = MsgActivityMessage.UploadAttachment
    }

    const directChatPayload: IDirectMessage = {
      id: uniqueId,
      businessId: businessId,

      text: text,

      videoAttachmentsData,
      audioAttachmentsData,
      fileAttachmentsData,

      senderId: senderId,
      recipientId: recipientId,
      attachments,
      isTextEdited: false,
      chatId: chatId,
      emotionReactions: {},
      messageType: MessageType.Direct,
      messageHash: uniqueId,

      createdBy: senderId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDeleted: false,
      readBy: [],
      activityMessage: activityMessage,

      messageLastActionType: MessageLastActionType.Direct,
      replyMessage: replyMessage,
      notificationMessage,

    }

    await addDataWithCustomIdInFireStore(
      directChatPayload,
      `tenants/${businessId}/direct-chats/${chatId}/direct-chat-messages`,
      uniqueId
    );


    const updateMessageInChat = {
      lastSentMessage: directChatPayload,
      messageHash: uuid(),
      updatedAt: Date.now(),
    };

    await updateDataInFireStore(
      chatId,
      updateMessageInChat,
      `tenants/${businessId}/direct-chats`
    );

  };

  const directChatLastSeenSetHandler = async (
    userId: string,
    businessId: string,
    chatId: string,
    isOnChatScreen: boolean
  ) => {

    const directChatLastSeenPayload: IDirectChatUserLastSeen = {
      userId: userId,
      businessId: businessId,
      lastSeenAt: Date.now(),
      isOnChatScreen: isOnChatScreen,
      chatId: chatId
    }

    await addDataWithCustomIdInFireStore(
      directChatLastSeenPayload,
      `tenants/${businessId}/direct-chats/${chatId}/direct-chat-message-user-last-seen`,
      userId
    );

  };


  const WSMsgSendHandler = async (
    text: string,
    attachments: IAttachment[],
    senderId: string,
    recipientId: string,
    chatId: string,
    businessId: string,
    replyMessage: IWSChatReplyMessageReference,
    videoAttachments,
    audioAttachments,
    fileAttachments,
    clientMessageId?: string,
    clientOrder?: number,
    clientCreatedAt?: number
  ) => {

    let videoAttachmentsData: IVideoAttachmentData[] = [];
    let audioAttachmentsData: IAudioAttachmentData[] = [];
    let fileAttachmentsData: IFileAttachmentData[] = [];

    if (videoAttachments?.length) {
      const videoUploadPath = `businessId:${businessId}/chatId:${chatId}/video`;
      videoAttachmentsData = await uploadMultipleAttachmentsToServer(videoAttachments, videoUploadPath) as IVideoAttachmentData[];
    }

    if (audioAttachments?.length) {
      const audioUploadPath = `businessId:${businessId}/chatId:${chatId}/audio`;
      audioAttachmentsData = await uploadMultipleAttachmentsToServer(audioAttachments, audioUploadPath) as IAudioAttachmentData[];
    }

    if (fileAttachments?.length) {
      const fileUploadPath = `businessId:${businessId}/chatId:${chatId}/file`;
      fileAttachmentsData = await uploadMultipleAttachmentsToServer(fileAttachments, fileUploadPath) as IFileAttachmentData[];
    }


    if (text === "" && !videoAttachmentsData?.length && !audioAttachmentsData?.length && !fileAttachmentsData?.length) return;
    const uniqueId = clientMessageId || uuid()
    const messageHash = uniqueId

    const createdAt = clientCreatedAt || getSyncedNow();
    const updatedAt = createdAt;

    const WSChatPayload: IWSMessage = {
      id: uniqueId,
      businessId: businessId,

      text: text,

      videoAttachmentsData,
      audioAttachmentsData,
      fileAttachmentsData,

      senderId: senderId,
      recipientId: recipientId,
      attachments,
      chatId: chatId,
      readByUserIds: [senderId],
      emotionReactions: {},
      messageType: MessageType.WorkSpace,
      messageHash: messageHash,

      createdBy: senderId,
      createdAt: createdAt,
      updatedAt: updatedAt,
      clientCreatedAt: clientCreatedAt || createdAt,
      isDeleted: false,
      readBy: [],

      messageLastActionType: MessageLastActionType.WorkSpace,
      replyMessage: replyMessage,
      isTextEdited: false,
      clientOrder: clientOrder
    }

    const addMessageRes = await addDataWithCustomIdInFireStore(
      WSChatPayload,
      `tenants/${user?.businessId}/workspace-chats/${chatId}/workspace-chat-messages`,
      uniqueId
    );


    const updateMessageInChat = {
      lastSentMessage: WSChatPayload,
      messageHash: uuid(),
      updatedAt: Date.now(),
      id: chatId
    };

    await upsertDataInFirestore(
      chatId,
      updateMessageInChat,
      `tenants/${user?.businessId}/workspace-chats`
    );

    return WSChatPayload;
  };


  // subspace chat

  const SPMsgSendHandler = async ({
    text,
    attachments,
    senderId,
    recipientId,
    subspaceId,
    workspaceId,
    businessId,
    replyMessage,
    videoAttachments,
    audioAttachments,
    fileAttachments,
    clientCreatedAt,
    clientMessageId
  }: ISPtMsgSendHandlerPayload) => {

    let videoAttachmentsData: IVideoAttachmentData[] = [];
    let audioAttachmentsData: IAudioAttachmentData[] = [];
    let fileAttachmentsData: IFileAttachmentData[] = [];

    if (videoAttachments?.length) {
      const videoUploadPath = `businessId:${businessId}/workspaceId:${workspaceId}/subspaceId:${subspaceId}/video`;
      videoAttachmentsData = await uploadMultipleAttachmentsToServer(videoAttachments, videoUploadPath) as IVideoAttachmentData[];
    }

    if (audioAttachments?.length) {
      const audioUploadPath = `businessId:${businessId}/workspaceId:${workspaceId}/subspaceId:${subspaceId}/audio`;
      audioAttachmentsData = await uploadMultipleAttachmentsToServer(audioAttachments, audioUploadPath) as IAudioAttachmentData[];
    }

    if (fileAttachments?.length) {
      const fileUploadPath = `businessId:${businessId}/workspaceId:${workspaceId}/subspaceId:${subspaceId}/file`;
      fileAttachmentsData = await uploadMultipleAttachmentsToServer(fileAttachments, fileUploadPath) as IFileAttachmentData[];
    }


    if (text === "" && !videoAttachmentsData?.length && !audioAttachmentsData?.length && !fileAttachmentsData?.length) return;
    const uniqueId = clientMessageId || uuid()

    const createdAt = clientCreatedAt || getSyncedNow();
    const updatedAt = createdAt;

    const SPChatPayload: ISubSpaceMessage = {
      id: uniqueId,
      businessId: businessId,

      text: text,

      videoAttachmentsData,
      audioAttachmentsData,
      fileAttachmentsData,

      senderId: senderId,
      recipientId: recipientId,
      attachments,
      isEdited: false,
      subspaceId: subspaceId,
      workspaceId: workspaceId,
      readByUserIds: [senderId],
      emotionReactions: {},
      messageType: MessageType.Subspace,
      messageHash: uniqueId,

      createdBy: senderId,
      createdAt: createdAt,
      updatedAt: updatedAt,
      clientCreatedAt: clientCreatedAt || createdAt,
      isDeleted: false,
      readBy: [],

      messageLastActionType: MessageLastActionType.Created,
      replyMessage: replyMessage,

    }

    await addDataWithCustomIdInFireStore(
      SPChatPayload,
      `tenants/${user?.businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}/subspace-chat-messages`,
      uniqueId
    );


    const updateMessageInSubspaceList = {
      lastSentMessage: SPChatPayload,
      messageHash: uuid(),
      updatedAt: Date.now(),
      id: subspaceId
    };

    await upsertDataInFirestore(
      subspaceId,
      updateMessageInSubspaceList,
      `tenants/${user?.businessId}/workspace-chats/${workspaceId}/subspaces`
    );

    return SPChatPayload;
  };

  return {
    workspaceDocumentAdd,
    subSpaceAdd,
    subSpaceEdit,
    getAllInboxChats,
    getAllGroups,
    getInboxChatById,
    getGroupInfoById,
    getWorkspaces,
    getWorkspaceGroupMembersInfoById,
    getWorkspaceFolderInfoById,
    getSubSpaceGroupMembersInfoById,
    addMessage,
    editMessage,
    addMessageLike,
    createSubSpace,
    updateSubSpace,
    deleteSubSpace,
    initiateChatIfNeeded,
    getSpaceDetail,
    realtimeChatListHandler,
    realtimeGroupListHandler,
    realtimeMessageHandler,
    messagesHandler,
    reactionHandler,
    messageDeleteHandler,
    removeMemberFromSubspace,
    getUnReadMessages,
    directMsgSendHandler,
    WSMsgSendHandler,
    directChatLastSeenSetHandler,
    SPMsgSendHandler,
  };
};
