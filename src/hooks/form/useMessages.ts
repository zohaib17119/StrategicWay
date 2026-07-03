/* eslint-disable @typescript-eslint/no-explicit-any */
// ** Store Imports
// ** Types import
import { AppDispatch } from "../../store";

import { useCallback, useEffect, useRef } from "react";
import {
  CloudFirestoreUnsubscribe,
  FirebaseServiceInstance,
} from "src/Services/firebase.service";
import {
  IDirectMessagesList,
  IDirectMessage,
  IDirectChatReplyMessageReference,
  IDirectChatUserLastSeen,
  IWSChatReplyMessageReference,
  IWSChatList,
  ISubSpaceChatList,
  IAddEmojiReactionOnSPMsgPayload,
  IRemoveEmojiReactionOnSPMsgPayload,
  IVideoAttachmentData,
  IAudioAttachmentData,
  IFileAttachmentData,
  IAttachment,
  IWSMessage,
  ISubSpaceMessage,
} from "src/types/chat";
import flatMap from "lodash/flatMap";
import uniq from "lodash/uniq";
import lodashUniqBy from "lodash/uniqBy";
import lodashSortBy from "lodash/sortBy";
import { useDispatch } from "react-redux";
import {
  addMessagesToDirectChat,
  addMessagesToWsChat,
  emptyDirectChatReplyMessageReference,
  emptyWSChatReplyMessageReference,
  incrementDirectChatUnSeenMessageCountNumber,
  incrementWsChatUnSeenMessageCountNumber,
  loadOlderDirectChatMessages,
  loadOlderWsChatMessages,
  scrollToChatMessageId,
  setAllDirectMessageSideBar,
  setDirectChatInfoInitialFetchStatusTrue,
  setDirectChatReplyMessageReference,
  setDirectMessageInSideBarAndMessages,
  setUserDirectChatLastSeenMessages,
  setUserDirectChatLastSeenMessageZero,
  setUserWsChatLastSeenMessages,
  setUserWsChatLastSeenMessageZero,
  setWSChatReplyMessageReference,
  updateDirectMessageList,
  updateLastSeenAt,
  updateSingleWorkspaceSideBar,
  updateWsLastSeenAt,
} from "src/store/apps/chat";
import { v4 as uuid } from "uuid";
import { getUniqueString, truncateText } from "src/utils/text";
import { playSound } from "src/utils/playSound";
import { useToast } from "../useToast";
import { MessageLastActionType, MessageType, MsgActivityMessage } from "src/enums/messageEnum";
import { useFireStore } from "../useFirestore";
import { uploadMultipleAttachmentsToServer } from "src/utils/s3";
import { useAuth } from "../useAuth";
import { getSyncedNow } from "src/utils/timeSync";

const notificationSound =
  "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/NotificationSound/notificationsound.mp3";

interface IExistingChatList {
  [chatId: string]: IDirectMessagesList;
}

export const useMessages = (userId: string) => {
  const { updateDataInFireStore, addDataWithCustomIdInFireStore } = useFireStore();
  const firestore = FirebaseServiceInstance.firestore;
  const collection = FirebaseServiceInstance.collection;
  const onSnapshot = FirebaseServiceInstance.onSnapshot;
  const limit = FirebaseServiceInstance.limit;
  const orderBy = FirebaseServiceInstance.orderBy;
  const where = FirebaseServiceInstance.where;
  const query = FirebaseServiceInstance.query;
  const getDocs = FirebaseServiceInstance.getDocs;
  const startAfter = FirebaseServiceInstance.startAfter;
  const arrayUnion = FirebaseServiceInstance.arrayUnion;
  const arrayRemove = FirebaseServiceInstance.arrayRemove;
  const doc = FirebaseServiceInstance.doc;
  const updateDoc = FirebaseServiceInstance.updateDoc;
  const getDoc = FirebaseServiceInstance.getDoc;
  const setDoc = FirebaseServiceInstance.setDoc;
  const getCountFromServer = FirebaseServiceInstance.getCountFromServer;
  const toast = useToast();




  const dispatch = useDispatch<AppDispatch>();

  const unsubscribeRef = useRef<CloudFirestoreUnsubscribe | null>(null);
  const unsubscribeWSChatRef = useRef<CloudFirestoreUnsubscribe | null>(null);
  const existingChatMessageList = useRef<IExistingChatList>({});
  const lastNotifiedDirectMessageId = useRef<string | null>(null);
  const lastNotifiedWSMessageId = useRef<string | null>(null);

  const setAllDirectMessageInSideBar = async (data: IDirectMessagesList[]) => {
    return dispatch(setAllDirectMessageSideBar([...data]));
  };

  const updateDirectMessageInSideBar = (data: IDirectMessagesList) => {
    dispatch(setDirectMessageInSideBarAndMessages({ ...data }));
  };

  const updateDirectMessageInChat = async (
    chatId: string,
    data: IDirectMessage[],
    ammendLocation: "asc" | "desc"
  ) => {
    await dispatch(
      updateDirectMessageList({
        chatId,
        ammendLocation,
        data,
      })
    );
  };

  const { user, userProfiles, fetchAssociationsByIdsIfMissing } = useAuth();
  const businessId = user?.businessId as string;

  const loadInitialDirectMessages = async () => {
    const directMessageList: IDirectMessagesList[] = [];
    const messagesRef = collection(firestore, `tenants`, businessId, `direct-chats`);
    const queryToPerform = query(
      messagesRef,
      where("participants", "array-contains", userId),
      orderBy("updatedAt", "desc")
    );

    const querySnapshot = await getDocs(queryToPerform);

    querySnapshot.forEach((docSnap) => {
      const singleDirectMessageList = ({ id: docSnap.id, ...docSnap.data() } as IDirectMessagesList);
      directMessageList.push(singleDirectMessageList);
      existingChatMessageList.current[singleDirectMessageList.id] = singleDirectMessageList;
    });

    // ⬇️ Fetch missing association profiles via RTK Query
    const allParticipantsIds = flatMap(directMessageList, (dm) => dm.participants);
    const uniqueParticipants = uniq(allParticipantsIds.filter((id) => id && id.trim() !== ""));

    await fetchAssociationsByIdsIfMissing(uniqueParticipants);

    // save in redux
    await setAllDirectMessageInSideBar(directMessageList);

    // Prefetch last 8 messages for each sidebar chat
    const prefetchLimit = 8;
    await Promise.all(
      directMessageList.map(async (chat) => {
        try {
          const fetched = await loadLatestDirectChatMessagesFromFirestore(chat.id, prefetchLimit, businessId);
          if (fetched > 0) {
            dispatch(setDirectChatInfoInitialFetchStatusTrue(chat.id));
          }
        } catch (error) {
          console.error("Error prefetching direct chat messages:", chat?.id, error);
        }
      })
    );

    // Set up the real-time listener and store the unsubscribe function
    unsubscribeRef.current = await setRealTimeListnerForDirectMessages();
  };

  const setRealTimeListnerForDirectMessages = async () => {
    const messagesRef = collection(firestore, `tenants`, businessId, `direct-chats`);
    const queryToPerform = query(
      messagesRef,
      where("participants", "array-contains", userId),
      orderBy("updatedAt", "desc"),
      limit(1)
    );

    let isListeningFirstTime = true;

    const unsubscribe = onSnapshot(queryToPerform, (querySnapshot) => {
      querySnapshot.forEach((docSnap) => {
        const latestMessageList = ({ id: docSnap.id, ...docSnap.data() } as IDirectMessagesList);

        // ⬇️ Ensure associations exist for sidebar rendering
        const allParticipantsIds = latestMessageList.participants;
        fetchAssociationsByIdsIfMissing(allParticipantsIds);

        // update in redux
        updateDirectMessageInSideBar(latestMessageList);

        if (
          !window.location.pathname.includes(latestMessageList.id) &&
          latestMessageList.lastSentMessage?.createdBy !== userId
        ) {
          incrementDirectChatUnSeenMessageCount(latestMessageList.id);

          if (isListeningFirstTime) {
            isListeningFirstTime = false;
            return;
          }

          if (latestMessageList.lastSentMessage?.id === lastNotifiedDirectMessageId.current) {
            return;
          }

          playSound(notificationSound);

          toast?.open({
            type: "message",
            title: "Direct Message",
            message: latestMessageList.lastSentMessage.text,
            senderId: latestMessageList.lastSentMessage.senderId,
            userName: latestMessageList.lastSentMessage.notificationMessage.split(" ")[0],
            businessId: latestMessageList.lastSentMessage.businessId,
            url: `/messages/direct/${latestMessageList.id}`,
            state: `/messages/direct/${latestMessageList.id}`,
          });

          lastNotifiedDirectMessageId.current = latestMessageList.lastSentMessage?.id;
        }
      });
    });

    return unsubscribe;
  };
//  listner for typing indicator
const listenWSTypingUsers = (
  chatId: string,
  myUserId: string,
  // userId: string,
  onChange: (any) => void
) => {
  const ref =  doc(
  firestore,
  `tenants/${businessId}/workspace-chats/${chatId}`
);

   const unsub = onSnapshot(ref, (snap) => {
      const data = snap.data();
    const typingUsers: string[] = Array.isArray(data.typingUsers) ? data.typingUsers : [];

    // optional: apna id UI me show na karna ho
    const others = typingUsers.filter((id) => id !== myUserId);
     onChange(others);
  });

  return unsub; 
};


const listenDirectChatTypingUsers = (chatId : string, myUserId: string, onChange: (any)=> void) => {
  const ref = doc(
  firestore,
  `tenants/${businessId}/direct-chats/${chatId}`
);
  const unsub = onSnapshot(ref, (snap) => {
      const data = snap.data();
    const typingUsers: string[] = Array.isArray(data.typingUsers) ? data.typingUsers : [];

    // optional: apna id UI me show na karna ho
    const others = typingUsers.filter((id) => id !== myUserId);
     onChange(others);
  });

  return unsub; // ❗ IMPORTANT
};
const listenSubSpaceTypingUsers = (
  workspaceId: string,
  subspaceId: string,
  myUserId: string,
  onChange: (any) => void
) => {
  const ref = doc(
    firestore,
    `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}`
  );
  const unsub = onSnapshot(ref, (snap) => {
    const data = snap.data();
    const typingUsers: string[] = Array.isArray(data?.typingUsers) ? data.typingUsers : [];
    const others = typingUsers.filter((id) => id !== myUserId);
    onChange(others);
  });
  return unsub;
};
//  listner for typing indicator end
  const setRealTimeListnerForWSMessages = async (wsIds: string[]) => {
    const messagesRef = collection(firestore, `tenants/${businessId}/workspace-chats`);

    const queryToPerform = query(messagesRef,
      where("id", "in", wsIds),
      orderBy("lastSentMessage.updatedAt", "desc"),
      limit(1)
    );

    let isListeningFirstTime = true;

    const unsubscribe = onSnapshot(queryToPerform, (querySnapshot) => {
      querySnapshot.forEach((docSnap) => {
        const latestMessageList = ({ id: docSnap.id, ...docSnap.data() } as IWSChatList);
        const lastMessage = latestMessageList.lastSentMessage;

        dispatch(
          updateSingleWorkspaceSideBar({
            id: latestMessageList.id,
            lastMessageText: lastMessage.text,
            createdAt: lastMessage?.createdAt, // (kept as-is from your code)
            lastMessage: lastMessage,
          })
        );

        if (
          !window.location.pathname.includes(latestMessageList.id) &&
          lastMessage?.createdBy !== userId
        ) {
          incrementWsChatUnSeenMessageCount(latestMessageList.id,lastMessage?.id);

          if (isListeningFirstTime) {
            isListeningFirstTime = false;
            return;
          }
          const creator = userProfiles?.find((u) => u._id == latestMessageList?.lastSentMessage?.senderId);
          console.log("creator",creator)
          const username = creator
            ? `${creator?.firstName || ""} ${creator?.lastName || ""}`.trim() || ""
            : "";

          if (lastMessage?.id === lastNotifiedWSMessageId.current) {
            return;
          }

          playSound(notificationSound);

          toast?.open({
            type: "message",
            title: "Workspace Message",
            message: latestMessageList.lastSentMessage.text,
            senderId: latestMessageList.lastSentMessage.senderId,
            userName: username,
            businessId: latestMessageList.lastSentMessage.businessId,
            url: `/messages/workspaces/${latestMessageList.id}`,
            state: `/messages/workspaces/${latestMessageList.id}`,
          });

          lastNotifiedWSMessageId.current = lastMessage?.id;
        }
      });
    });

    return unsubscribe;
  };

  const loadOlderWsChatMessagesFromFirestore = async (lastLoadedMessage: IWSMessage, loadLimit: number) => {

    if (lastLoadedMessage) {
      const messagesRef = collection(FirebaseServiceInstance.firestore, `tenants/${businessId}/workspace-chats/${lastLoadedMessage.chatId}/workspace-chat-messages`);

      // Query to get older messages based on the `createdAt` field
      const olderMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "desc"), // Order by creation date in descending order
        startAfter(lastLoadedMessage.createdAt), // Start after the timestamp of the last loaded message
        limit(loadLimit) // Limit the query to the number of messages you want to load
      );
      // Fetch the messages
      const querySnapshot = await getDocs(olderMessagesQuery);
      const olderMessages = querySnapshot.docs.map(doc => ({ ...doc.data() })) as IWSMessage[];
      await dispatch(loadOlderWsChatMessages(olderMessages))
      return olderMessages.length
    }
  }
  const loadOlderDirectChatMessagesFromFirestore = async (
    lastLoadedMessage: IDirectMessage,
    loadLimit: number
  ) => {
    if (lastLoadedMessage) {
      const messagesRef = collection(
        FirebaseServiceInstance.firestore,
        `tenants/${lastLoadedMessage?.businessId}/direct-chats/${lastLoadedMessage.chatId}/direct-chat-messages`
      );

      const olderMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "desc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const querySnapshot = await getDocs(olderMessagesQuery);
      const olderMessages = querySnapshot.docs.map((d) => ({ ...d.data() })) as IDirectMessage[];
      await dispatch(loadOlderDirectChatMessages(olderMessages));
      return olderMessages.length;
    }
  };

  const loadLatestDirectChatMessagesFromFirestore = async (chatId: string, loadLimit: number, businessId: string) => {

    const messagesRef = collection(FirebaseServiceInstance.firestore, `tenants/${businessId}/direct-chats/${chatId}/direct-chat-messages`);

    // Query to get older messages based on the `createdAt` field
    const olderMessagesQuery = query(
      messagesRef,
      orderBy("createdAt", "desc"), // Order by creation date in descending order
      limit(loadLimit) // Limit the query to the number of messages you want to load
    );
    // Fetch the messages
    const querySnapshot = await getDocs(olderMessagesQuery);
    const olderMessages = querySnapshot.docs.map(doc => ({ ...doc.data() })) as IDirectMessage[];
    dispatch(addMessagesToDirectChat({ messages: olderMessages, chatId, addPosition: 'start' }))
    return olderMessages.length

  }
  const loadLatestWsChatMessagesFromFirestore = async (chatId: string, loadLimit: number) => {

    const messagesRef = collection(FirebaseServiceInstance.firestore, `tenants/${businessId}/workspace-chats/${chatId}/workspace-chat-messages`);

    // Query to get older messages based on the `createdAt` field
    const olderMessagesQuery = query(
      messagesRef,
      orderBy("createdAt", "desc"), // Order by creation date in descending order
      limit(loadLimit) // Limit the query to the number of messages you want to load
    );
    // Fetch the messages
    const querySnapshot = await getDocs(olderMessagesQuery);
    const olderMessages = querySnapshot.docs.map(doc => ({ ...doc.data() })) as IDirectMessage[];
    dispatch(addMessagesToWsChat({ messages: olderMessages, chatId, addPosition: 'start' }))
    return olderMessages.length

  }

  const loadNewerDirectChatMessagesFromFirestore = async (lastLoadedMessage: IDirectMessage, loadLimit: number) => {

    if (lastLoadedMessage) {
      const messagesRef = collection(FirebaseServiceInstance.firestore, `tenants/${lastLoadedMessage?.businessId}/direct-chats/${lastLoadedMessage.chatId}/direct-chat-messages`);

      // Query to get older messages based on the `createdAt` field
      const olderMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "asc"), // Order by creation date in descending order
        startAfter(lastLoadedMessage.createdAt), // Start after the timestamp of the last loaded message
        limit(loadLimit) // Limit the query to the number of messages you want to load
      );
      // Fetch the messages
      const querySnapshot = await getDocs(olderMessagesQuery);
      const olderMessages = querySnapshot.docs.map(doc => ({ ...doc.data() })) as IDirectMessage[];
      await dispatch(loadOlderDirectChatMessages(olderMessages))
      return olderMessages.length
    }
  }
  const loadNewerWsChatMessagesFromFirestore = async (lastLoadedMessage: IDirectMessage, loadLimit: number) => {

    if (lastLoadedMessage) {
      const messagesRef = collection(FirebaseServiceInstance.firestore, `tenants/${businessId}/workspace-chats/${lastLoadedMessage.chatId}/workspace-chat-messages`);

      // Query to get older messages based on the `createdAt` field
      const olderMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "asc"), // Order by creation date in descending order
        startAfter(lastLoadedMessage.createdAt), // Start after the timestamp of the last loaded message
        limit(loadLimit) // Limit the query to the number of messages you want to load
      );
      // Fetch the messages
      const querySnapshot = await getDocs(olderMessagesQuery);
      const olderMessages = querySnapshot.docs.map(doc => ({ ...doc.data() })) as IWSMessage[];
      await dispatch(loadOlderWsChatMessages(olderMessages))
      return olderMessages.length
    }
  }
  const getDirectChatIdUsingUserIds = async ({
    chatCreatorId,
    chatRecipientId,
    businessId,
  }: {
    chatCreatorId: string;
    chatRecipientId: string;
    businessId: string;
  }): Promise<IDirectMessagesList | null> => {
    if (chatCreatorId === chatRecipientId) return null;

    const directChatId = getUniqueString(chatCreatorId, chatRecipientId);
    const messagesDocRef = doc(firestore, "tenants", businessId, "direct-chats", directChatId);
    const docSnapshot = await getDoc(messagesDocRef);

    if (!docSnapshot.exists()) {
      const newChatData: IDirectMessagesList = {
        id: directChatId,
        participants: [chatCreatorId, chatRecipientId],
        lastSentMessage: null,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        businessId: businessId,
        createdBy: chatCreatorId,
      };

      await setDoc(messagesDocRef, newChatData);
      return newChatData;
    } else {
      return docSnapshot.data() as IDirectMessagesList;
    }
  };

  useEffect(() => {
    // Cleanup when the component unmounts or userId changes
    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
      }
      if (unsubscribeWSChatRef.current) {
        unsubscribeWSChatRef.current();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Function to initialize message loading, only called when you explicitly invoke it
  const initializeDirectMessagesListner = useCallback(() => {
    if (!userId) return;
    loadInitialDirectMessages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  // direct chat
  const setDirectMessageChatMessageReference = (
    directChatReplyMessageReferenceData: IDirectChatReplyMessageReference
  ) => {
    dispatch(setDirectChatReplyMessageReference(directChatReplyMessageReferenceData));
  };

  const addEmojiReactionOnDirectMsg = async (
    emojiUniCode,
    chatId,
    messageId,
    userId,
    businessId
  ) => {
    const chatRef = doc(firestore, `tenants/${businessId}/direct-chats/${chatId}`);
    const messageRef = doc(
      firestore,
      `tenants/${businessId}/direct-chats/${chatId}/direct-chat-messages`,
      messageId
    );

    const newUpdatedAtTime = Date.now();
    try {
      await updateDoc(messageRef, {
        [`emotionReactions.${emojiUniCode}`]: arrayUnion(userId),
        messageHash: uuid(),
        updatedAt: newUpdatedAtTime,
        activityMessage: MsgActivityMessage.Reacted,
      });

      const updatedMessageSnap = await getDoc(messageRef);
      if (updatedMessageSnap.exists()) {
        const updatedMessage = updatedMessageSnap.data();

        await updateDoc(chatRef, {
          lastSentMessage: updatedMessage,
          updatedAt: newUpdatedAtTime,
        });
      }
    } catch (error) {
      console.error("Error updating message: ", error);
    }
  };

  const removeEmojiReactionOnDirectMsg = async (
    emojiUniCode,
    chatId,
    messageId,
    userId,
    businessId
  ) => {
    const chatRef = doc(firestore, `tenants/${businessId}/direct-chats/${chatId}`);
    const messageRef = doc(
      firestore,
      `tenants/${businessId}/direct-chats/${chatId}/direct-chat-messages`,
      messageId
    );

    const newUpdatedAtTime = Date.now();
    try {
      await updateDoc(messageRef, {
        [`emotionReactions.${emojiUniCode}`]: arrayRemove(userId),
        messageHash: uuid(),
        updatedAt: newUpdatedAtTime,
        activityMessage: MsgActivityMessage.UnReacted,
      });

      const updatedMessageSnap = await getDoc(messageRef);
      if (updatedMessageSnap.exists()) {
        const updatedMessage = updatedMessageSnap.data();

        await updateDoc(chatRef, {
          lastSentMessage: updatedMessage,
          updatedAt: newUpdatedAtTime,
        });
      }
    } catch (error) {
      console.error("Error updating message: ", error);
    }
  };

  const handleEditDirectMessageText = async (chatId, messageId, newText, businessId) => {
    if (!newText?.trim()) return;

    const chatRef = doc(firestore, `tenants/${businessId}/direct-chats/${chatId}`);
    const messageRef = doc(
      firestore,
      `tenants/${businessId}/direct-chats/${chatId}/direct-chat-messages`,
      messageId
    );

    const newUpdatedAtTime = Date.now();
    try {
      await updateDoc(messageRef, {
        text: newText,
        messageHash: uuid(),
        updatedAt: newUpdatedAtTime,
        activityMessage: MsgActivityMessage.Edited,
        isTextEdited: true,
      });

      const updatedMessageSnap = await getDoc(messageRef);
      if (updatedMessageSnap.exists()) {
        const updatedMessage = updatedMessageSnap.data();

        await updateDoc(chatRef, {
          lastSentMessage: updatedMessage,
          updatedAt: newUpdatedAtTime,
        });
      }
    } catch (error) {
      console.error("Error updating message: ", error);
    }
  };

  const handleEditWSMessageText = async (chatId, messageId, newText, businessId) => {
    if (!newText?.trim()) return;

    const chatRef = doc(firestore, `tenants/${businessId}/workspace-chats/${chatId}`);
    const messageRef = doc(firestore, `tenants/${businessId}/workspace-chats/${chatId}/workspace-chat-messages`, messageId);

    const newUpdatedAtTime = Date.now();
    try {
      await updateDoc(messageRef, {
        text: newText,
        messageHash: uuid(),
        updatedAt: newUpdatedAtTime,
        activityMessage: MsgActivityMessage.Edited,
        isTextEdited: true,
      });

      const updatedMessageSnap = await getDoc(messageRef);
      if (updatedMessageSnap.exists()) {
        const updatedMessage = updatedMessageSnap.data();

        await updateDoc(chatRef, {
          lastSentMessage: updatedMessage,
          updatedAt: newUpdatedAtTime,
        });
      }
    } catch (error) {
      console.error("Error updating message: ", error);
    }
  };
  const handleEditSubMessageText = async (workspaceId, subspaceId, messageId, newText, businessId) => {
    if (!newText?.trim()) return;

    const chatRef = doc(
      firestore,
      `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}`
    );
    const messageRef = doc(
      firestore,
      `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}/subspace-chat-messages`,
      messageId
    );

    const newUpdatedAtTime = Date.now();
    try {
      await updateDoc(messageRef, {
        text: newText,
        messageHash: uuid(),
        updatedAt: newUpdatedAtTime,
        activityMessage: MsgActivityMessage.Edited,
        isTextEdited: true,
        isEdited: true,
      });

      const updatedMessageSnap = await getDoc(messageRef);
      if (updatedMessageSnap.exists()) {
        const updatedMessage = updatedMessageSnap.data();

        await updateDoc(chatRef, {
          lastSentMessage: updatedMessage,
          updatedAt: newUpdatedAtTime,
        });
      }
    } catch (error) {
      console.error("Error updating message: ", error);
    }
  };

  const handleDeleteDirectMessage = async (chatId: string, messageId: string) => {
    const chatRef = doc(firestore, `tenants/${businessId}/direct-chats/${chatId}`);
    const messageRef = doc(
      firestore,
      `tenants/${businessId}/direct-chats/${chatId}/direct-chat-messages`,
      messageId
    );

    const uniqueId = uuid();
    const newUpdatedTime = Date.now();
    const messageEditObject = {
      isDeleted: true,
      updatedAt: newUpdatedTime,
      messageHash: uniqueId,
      text: "",
      activityMessage: MsgActivityMessage.Deleted,
    };

    await updateDataInFireStore(
      messageId,
      messageEditObject,
      `tenants/${businessId}/direct-chats/${chatId}/direct-chat-messages`
    );

    const updatedMessageSnap = await getDoc(messageRef);
    if (updatedMessageSnap.exists()) {
      const updatedMessage = updatedMessageSnap.data();

      await updateDoc(chatRef, {
        lastSentMessage: updatedMessage,
        updatedAt: newUpdatedTime,
      });
    }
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
      chatId: chatId,
    };

    await addDataWithCustomIdInFireStore(
      directChatLastSeenPayload,
      `tenants/${businessId}/direct-chats/${chatId}/direct-chat-message-user-last-seen`,
      userId
    );
  };

  const WsChatLastSeenSetHandler = async (
    userId: string,
    businessId: string,
    chatId: string,
    isOnChatScreen: boolean
  ) => {
    const WsChatLastSeenPayload: IDirectChatUserLastSeen = {
      userId: userId,
      businessId: businessId,
      lastSeenAt: Date.now(),
      isOnChatScreen: isOnChatScreen,
      chatId: chatId,
    };

    await addDataWithCustomIdInFireStore(
      WsChatLastSeenPayload,
      `tenants/${businessId}/workspace-chats/${chatId}/user-last-seen`,
      userId
    );
  };
  const SubSpaceChatLastSeenSetHandler = async (
    userId: string,
    businessId: string,
    workspaceId: string,
    subspaceId: string,
    isOnChatScreen: boolean
  ) => {
    const SubSpaceLastSeenPayload: IDirectChatUserLastSeen = {
      userId: userId,
      businessId: businessId,
      lastSeenAt: Date.now(),
      isOnChatScreen: isOnChatScreen,
      chatId: subspaceId,
    };

    await addDataWithCustomIdInFireStore(
      SubSpaceLastSeenPayload,
      `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}/user-last-seen`,
      userId
    );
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
    notificationMessage,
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

    // decide action



    if (text === "" && !videoAttachmentsData?.length && !audioAttachmentsData?.length && !fileAttachmentsData?.length) return;
    const uniqueId = clientMessageId || uuid()
    let activityMessage: string
    if (text) {
      activityMessage = truncateText(text, 10)
    } else {
      activityMessage = MsgActivityMessage.UploadAttachment
    }

    const createdAt = clientCreatedAt || getSyncedNow();
    const updatedAt = createdAt;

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
      createdAt: createdAt,
      updatedAt: updatedAt,
      clientCreatedAt: clientCreatedAt || createdAt,
      isDeleted: false,
      readBy: [],
      activityMessage: activityMessage,

      messageLastActionType: MessageLastActionType.Direct,
      replyMessage: replyMessage,
      notificationMessage,
      clientOrder: clientOrder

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

    return directChatPayload;
  };
  const getDirectChatMessagesRange = async (
    lastLoadedMessage: IDirectMessage,
    loadLimit: number
  ) => {
    if (lastLoadedMessage) {
      const messagesRef = collection(
        FirebaseServiceInstance.firestore,
        `tenants/${businessId}/direct-chats/${lastLoadedMessage.chatId}/direct-chat-messages`
      );

      const olderMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "desc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const newerMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "asc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const [olderSnapshot, newerSnapshot] = await Promise.all([
        getDocs(olderMessagesQuery),
        getDocs(newerMessagesQuery),
      ]);

      const olderMessages = olderSnapshot.docs
        .map((docSnap) => ({ ...docSnap.data() } as IDirectMessage))
        .reverse();

      const newerMessages = newerSnapshot.docs.map(
        (docSnap) => ({ ...docSnap.data() } as IDirectMessage)
      );

      const combinedArr = [...olderMessages, lastLoadedMessage, ...newerMessages];
      return lodashSortBy(lodashUniqBy(combinedArr, "id"), "createdAt");
    }
  };

  const getWSChatMessagesRange = async (
    serchmessage: any,
    loadLimit: number
  ) => {
    const lastLoadedMessage = serchmessage?.document
    console.log("yahan aya hai")
    console.log("lastLoadedMessage", lastLoadedMessage)
    if (lastLoadedMessage) {
      const messagesRef = collection(
        FirebaseServiceInstance.firestore,
        `tenants/${businessId}/workspace-chats/${lastLoadedMessage.chatId}/workspace-chat-messages`
      );

      const olderMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "desc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const newerMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "asc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const [olderSnapshot, newerSnapshot] = await Promise.all([
        getDocs(olderMessagesQuery),
        getDocs(newerMessagesQuery),
      ]);

      const olderMessages = olderSnapshot.docs
        .map((docSnap) => ({ ...docSnap.data() } as IWSMessage))
        .reverse();

      const newerMessages = newerSnapshot.docs.map(
        (docSnap) => ({ ...docSnap.data() } as IWSMessage)
      );

      const combinedArr = [...olderMessages, lastLoadedMessage, ...newerMessages];
      return lodashSortBy(lodashUniqBy(combinedArr, "id"), "createdAt");
    }
  };

  const getSubChatMessagesRange = async (
    serchmessage: any,
    loadLimit: number,
  ) => {
    const lastLoadedMessage = serchmessage?.document
    if (lastLoadedMessage) {
      const messagesRef = collection(
        FirebaseServiceInstance.firestore,
        `tenants/${businessId}/workspace-chats/${lastLoadedMessage?.workspaceId}/subspaces/${lastLoadedMessage?.subspaceId}/subspace-chat-messages`
      );

      const olderMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "desc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const newerMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "asc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const [olderSnapshot, newerSnapshot] = await Promise.all([
        getDocs(olderMessagesQuery),
        getDocs(newerMessagesQuery),
      ]);

      const olderMessages = olderSnapshot.docs
        .map((docSnap) => ({ ...docSnap.data() } as ISubSpaceMessage))
        .reverse();

      const newerMessages = newerSnapshot.docs.map(
        (docSnap) => ({ ...docSnap.data() } as ISubSpaceMessage)
      );

      const combinedArr = [...olderMessages, lastLoadedMessage, ...newerMessages];
      return lodashSortBy(lodashUniqBy(combinedArr, "id"), "createdAt");
    }
  };

  const getOlderWSChatMessages = async (
    lastLoadedMessage: IWSMessage,
    loadLimit: number
  ) => {
    if (lastLoadedMessage) {
      const messagesRef = collection(
        FirebaseServiceInstance.firestore,
        `tenants/${businessId}/workspace-chats/${lastLoadedMessage.chatId}/workspace-chat-messages`
      );

      const olderMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "desc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const olderSnapshot = await getDocs(olderMessagesQuery);

      return olderSnapshot.docs.map((docSnap) => ({ ...docSnap.data() } as IWSMessage)).reverse();
    }
  };
  const getOlderSubChatMessages = async (
    lastLoadedMessage: ISubSpaceMessage,
    loadLimit: number
  ) => {
    if (lastLoadedMessage) {
      const messagesRef = collection(
        FirebaseServiceInstance.firestore,
        `tenants/${businessId}/workspace-chats/${lastLoadedMessage?.workspaceId}/subspaces/${lastLoadedMessage?.subspaceId}/subspace-chat-messages`
      );

      const olderMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "desc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const olderSnapshot = await getDocs(olderMessagesQuery);

      return olderSnapshot.docs.map((docSnap) => ({ ...docSnap.data() } as ISubSpaceMessage)).reverse();
    }
  };
  const getOlderDirectChatMessages = async (
    lastLoadedMessage: IDirectMessage,
    loadLimit: number
  ) => {
    if (lastLoadedMessage) {
      const messagesRef = collection(
        FirebaseServiceInstance.firestore,
        `tenants/${businessId}/direct-chats/${lastLoadedMessage.chatId}/direct-chat-messages`
      );

      const olderMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "desc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const olderSnapshot = await getDocs(olderMessagesQuery);

      return olderSnapshot.docs.map((docSnap) => ({ ...docSnap.data() } as IDirectMessage)).reverse();
    }
  };

  const getNewerDirectChatMessages = async (
    lastLoadedMessage: IDirectMessage,
    loadLimit: number
  ) => {
    if (lastLoadedMessage) {
      const messagesRef = collection(
        FirebaseServiceInstance.firestore,
        `tenants/${businessId}/direct-chats/${lastLoadedMessage.chatId}/direct-chat-messages`
      );

      const newerMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "asc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const newerSnapshot = await getDocs(newerMessagesQuery);

      return newerSnapshot.docs
        .map((docSnap) => ({ ...docSnap.data() } as IDirectMessage))
        .reverse();
    }
  };
  const getNewerWSChatMessages = async (
    lastLoadedMessage: IWSMessage,
    loadLimit: number
  ) => {
    if (lastLoadedMessage) {
      const messagesRef = collection(
        FirebaseServiceInstance.firestore,
        `tenants/${businessId}/workspace-chats/${lastLoadedMessage.chatId}/workspace-chat-messages`
      );

      const newerMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "asc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const newerSnapshot = await getDocs(newerMessagesQuery);

      return newerSnapshot.docs
        .map((docSnap) => ({ ...docSnap.data() } as IWSMessage))
        .reverse();
    }
  };
  const getNewerSubChatMessages = async (
    lastLoadedMessage: ISubSpaceMessage,
    loadLimit: number
  ) => {
    console.log("loadsub mes", lastLoadedMessage)
    if (lastLoadedMessage) {
      const messagesRef = collection(
        FirebaseServiceInstance.firestore,
        `tenants/${businessId}/workspace-chats/${lastLoadedMessage?.workspaceId}/subspaces/${lastLoadedMessage?.subspaceId}/subspace-chat-messages`
      );

      const newerMessagesQuery = query(
        messagesRef,
        orderBy("createdAt", "asc"),
        startAfter(lastLoadedMessage.createdAt),
        limit(loadLimit)
      );

      const newerSnapshot = await getDocs(newerMessagesQuery);

      return newerSnapshot.docs
        .map((docSnap) => ({ ...docSnap.data() } as IWSMessage))
        .reverse();
    }
  };

  // workspace

  const setWSMessageChatMessageReference = (WSChatReplyMessageReferenceData: IWSChatReplyMessageReference) => {
    dispatch(setWSChatReplyMessageReference(WSChatReplyMessageReferenceData));
  };

  const emptyDirectMessageChatMessageReference = (chatId: string) => {
    dispatch(emptyDirectChatReplyMessageReference(chatId));
  };

  const emptyWSChatMessageReference = (chatId: string) => {
    dispatch(emptyWSChatReplyMessageReference(chatId));
  };

  const addEmojiReactionOnWSMsg = async (emojiUniCode, chatId, messageId, userId) => {

    const chatRef = doc(firestore, `tenants/${businessId}/workspace-chats/${chatId}`);
    const messageRef = doc(firestore, `tenants/${businessId}/workspace-chats/${chatId}/workspace-chat-messages`, messageId);

    const newUpdatedAtTime = Date.now()
    try {
      await updateDoc(messageRef, {
        [`emotionReactions.${emojiUniCode}`]: arrayUnion(userId),
        messageHash: uuid(),
        updatedAt: newUpdatedAtTime,
        activityMessage: MsgActivityMessage.Reacted,
      });

      const updatedMessageSnap = await getDoc(messageRef);
      if (updatedMessageSnap.exists()) {
        const updatedMessage = updatedMessageSnap.data();

        await updateDoc(chatRef, {
          lastSentMessage: updatedMessage,
          updatedAt: newUpdatedAtTime,
        });
      }
    } catch (error) {
      console.error("Error updating message: ", error);
    }
  };
  // typing Indicator Code
  const setWSTyping = async (chatId, userId: string, isTyping: boolean) =>{
    const messageRef = doc(
  firestore,
  `tenants/${businessId}/workspace-chats/${chatId}`
);
  await updateDoc(messageRef, {
    typingUsers: isTyping ? arrayUnion(userId) : arrayRemove(userId),
    // optional: lastTypingAt: serverTimestamp(), // debugging / UI
    // typingUpdatedAt: serverTimestamp(), // optional
  });
}
const setDirectChatTyping = async (chatId, userId: string, isTyping: boolean) =>{
    const messageRef = doc(
  firestore,
  `tenants/${businessId}/direct-chats/${chatId}`
);
  await updateDoc(messageRef, {
    typingUsers: isTyping ? arrayUnion(userId) : arrayRemove(userId),
    // optional: lastTypingAt: serverTimestamp(), // debugging / UI
    // typingUpdatedAt: serverTimestamp(), // optional
  });
}
  const setSubSpaceTyping = async (workspaceId: string, subspaceId: string, userId: string, isTyping: boolean) => {
    const messageRef = doc(
      firestore,
      `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}`
    );
    await updateDoc(messageRef, {
      typingUsers: isTyping ? arrayUnion(userId) : arrayRemove(userId),
    });
  }
  // typing Indicator Code end


  const removeEmojiReactionOnWSMsg = async (emojiUniCode, chatId, messageId, userId) => {
    const chatRef = doc(firestore, `tenants/${businessId}/workspace-chats/${chatId}`);
    const messageRef = doc(firestore, `tenants/${businessId}/workspace-chats/${chatId}/workspace-chat-messages`, messageId);

    const newUpdatedAtTime = Date.now()
    try {
      await updateDoc(messageRef, {
        [`emotionReactions.${emojiUniCode}`]: arrayRemove(userId),
        messageHash: uuid(),
        updatedAt: newUpdatedAtTime,
      });

      const updatedMessageSnap = await getDoc(messageRef);
      if (updatedMessageSnap.exists()) {
        const updatedMessage = updatedMessageSnap.data();

        await updateDoc(chatRef, {
          lastSentMessage: updatedMessage,
          updatedAt: newUpdatedAtTime,
        });
      }
    } catch (error) {
      console.error("Error updating message: ", error);
    }
  };

  const handleDeleteWSMessage = async (workspaceId: string, messageId: string) => {

    const chatRef = doc(firestore, `tenants/${businessId}/workspace-chats/${workspaceId}`);
    const messageRef = doc(firestore, `tenants/${businessId}/workspace-chats/${workspaceId}/workspace-chat-messages`, messageId);

    const uniqueId = uuid();
    const newUpdatedAtTime = Date.now();
    const messageEditObject = {
      isDeleted: true,
      updatedAt: newUpdatedAtTime,
      messageHash: uniqueId,
      text: "",
      activityMessage: MsgActivityMessage.Deleted,
    };

    await updateDataInFireStore(
      messageId,
      messageEditObject,
      `tenants/${businessId}/workspace-chats/${workspaceId}/workspace-chat-messages`
    );

    const updatedMessageSnap = await getDoc(messageRef);
    if (updatedMessageSnap.exists()) {
      const updatedMessage = updatedMessageSnap.data();

      await updateDoc(chatRef, {
        lastSentMessage: updatedMessage,
        updatedAt: newUpdatedAtTime,
      });
    }
  };
  const handleDeleteSubMessage = async (workspaceId: string, subspaceId: string, messageId: string) => {

    const chatRef = doc(firestore, `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}`);
    const messageRef = doc(firestore, `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}/subspace-chat-messages`, messageId);
    const uniqueId = uuid();
    const newUpdatedAtTime = Date.now();
    const messageEditObject = {
      isDeleted: true,
      updatedAt: newUpdatedAtTime,
      messageHash: uniqueId,
      text: "",
      activityMessage: MsgActivityMessage.Deleted,
    };

    await updateDataInFireStore(
      messageId,
      messageEditObject,
      `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}/subspace-chat-messages`
    );

    const updatedMessageSnap = await getDoc(messageRef);
    if (updatedMessageSnap.exists()) {
      const updatedMessage = updatedMessageSnap.data();

      await updateDoc(chatRef, {
        lastSentMessage: updatedMessage,
        updatedAt: newUpdatedAtTime,
      });
    }
  };

  const getDirectChatUnSeenMessageCount = async (userId: string, chatId: string) => {
    try {
      const lastSeenDataRef = doc(
        firestore,
        `tenants/${businessId}/direct-chats/${chatId}/direct-chat-message-user-last-seen`,
        userId
      );
      const lastSeenDataDoc = await getDoc(lastSeenDataRef);

      if (lastSeenDataDoc.exists()) {
        const lastSeenData = lastSeenDataDoc.data() as IDirectChatUserLastSeen;

        if (lastSeenData.isOnChatScreen) {
          dispatch(setUserDirectChatLastSeenMessages({ ...lastSeenData, unSeenCount: 0 }));
        } else {
          const messagesRef = collection(
            firestore,
            `tenants/${businessId}/direct-chats/${chatId}/direct-chat-messages`
          );
          const queryToPerform = query(messagesRef, where("updatedAt", ">", lastSeenData.lastSeenAt));

          const snapshot = await getCountFromServer(queryToPerform);
          const unSeenCount = snapshot.data().count;
          await dispatch(setUserDirectChatLastSeenMessages({ ...lastSeenData, unSeenCount }));
          return unSeenCount;
        }
      } else {
        return;
      }
    } catch (error) {
      console.error("Error retrieving last seen data:", error);
    }
    return 0;
  };

  const getWsChatUnSeenMessageCount = async (userId: string, chatId: string) => {

    try {
      const lastSeenDataRef = doc(firestore, `tenants/${businessId}/workspace-chats/${chatId}/user-last-seen`, userId);
      const lastSeenDataDoc = await getDoc(lastSeenDataRef);

      if (lastSeenDataDoc.exists()) {
        const lastSeenData = lastSeenDataDoc.data() as IDirectChatUserLastSeen;

        if (lastSeenData.isOnChatScreen) {
          dispatch(setUserWsChatLastSeenMessages({ ...lastSeenData,alreadyFetchedCount:true, unSeenCount: 0 }))
        } else {
          const messagesRef = collection(firestore, `tenants/${businessId}/workspace-chats/${chatId}/workspace-chat-messages`);
          const queryToPerform = query(messagesRef,
            where("updatedAt", ">", lastSeenData.lastSeenAt),
          );

          // Get only the count from the server
          const snapshot = await getCountFromServer(queryToPerform);
          const unSeenCount = snapshot.data().count
          await dispatch(setUserWsChatLastSeenMessages({ ...lastSeenData,alreadyFetchedCount:true, unSeenCount }))
          return unSeenCount;
        }
      } else {
        return
      }


    } catch (error) {
      console.error("Error retrieving last seen data:", error);
    }
    return 0
  }

  const setDirectChatUnSeenMessageCountZero = async (chatId: string) => {
    await dispatch(setUserDirectChatLastSeenMessageZero(chatId));
  };
  const setWsChatUnSeenMessageCountZero = async (chatId: string) => {
    await dispatch(setUserWsChatLastSeenMessageZero(chatId));
  };

  const setUpdateLastSeenAt = async (chatId: string) => {
    await dispatch(updateLastSeenAt({ chatId, timestamp: Date.now() }));
  };
  const setUpdateWsLastSeenAt = async (chatId: string) => {
    await dispatch(updateWsLastSeenAt({ chatId, timestamp: Date.now() }));
  };

  const incrementDirectChatUnSeenMessageCount = async (chatId: string) => {
    await dispatch(incrementDirectChatUnSeenMessageCountNumber(chatId));
  };

  const incrementWsChatUnSeenMessageCount = async (chatId: string,messageid: string) => {
    await dispatch(incrementWsChatUnSeenMessageCountNumber({chatId, messageid}));
  };

  const fetchDirectMessagesUntilSearched = async (
    chatId: string,
    searchedMessageId: string,
    searchedMessageCreatedAtTime: number,
    latestChatFetchedMessageCreatedTime: number
  ) => {
    const messagesRef = collection(
      firestore,
      `tenants/${businessId}/direct-chats/${chatId}/direct-chat-messages`
    );
    const queryToPerform = query(
      messagesRef,
      where("createdAt", ">=", Number(searchedMessageCreatedAtTime)),
      where("createdAt", "<=", Number(latestChatFetchedMessageCreatedTime)),
      orderBy("createdAt", "desc")
    );

    const querySnapshot = await getDocs(queryToPerform);

    const data: any[] = [];
    querySnapshot.forEach((docSnap) => {
      const singleDirectMessageList = ({ id: docSnap.id, ...docSnap.data() } as IDirectMessagesList);
      data.push(singleDirectMessageList);
    });

    await updateDirectMessageInChat(chatId, data as any, "desc").then(() => {
      dispatch(scrollToChatMessageId({ chatId, messageId: searchedMessageId }));
    });
  };

  const fetchWSLatestMessagesByWsIds = async (wsIds: string[]) => {
    try {
      const promises = wsIds.map((wsId) => {
        const docRef = doc(firestore, `tenants/${businessId}/workspace-chats`, wsId);
        return getDoc(docRef);
      });

      const docSnapshots = await Promise.all(promises);

      const results = docSnapshots
        .map((snap) => {
          if (!snap.exists()) return null;
          return { id: snap.id, ...snap.data() };
        })
        .filter((doc) => doc !== null);

      return results as IWSChatList[];
    } catch (error) {
      console.error("Error fetching workspace docs:", error);
      throw error;
    }
  };

  const fetchSubSpaceById = async (workspaceId: string, subspaceId: string) => {

    try {
      const docRef = doc(firestore, `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces`, subspaceId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {

        return { id: docSnap.id, ...docSnap.data() } as ISubSpaceChatList;
      } else {
        console.log("No such document!");
        return null;
      }
    } catch (error) {
      console.error("Error fetching subspace doc:", error);
      throw error; // re-throw or handle as needed
    }
  }


  const fetchWSAllSPByWSId = async (workspaceId: string, currentUserId: string) => {
    try {
      // Get a reference to the subspaces collection under the workspace
      const colRef = collection(firestore, `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces`);

      const q = query(colRef, where("participants", "array-contains", currentUserId));

      // Fetch all documents in the collection
      const querySnapshot = await getDocs(q);

      // Map over the docs to return an array of subspace objects
      const subspaces = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as ISubSpaceChatList[];

      return subspaces;
    } catch (error) {
      console.error("Error fetching subspace docs:", error);
      throw error;
    }
  }


  // subspace

  const addEmojiReactionOnSPMsg = async ({ emojiUniCode, workspaceId, subspaceId, messageId, userId }: IAddEmojiReactionOnSPMsgPayload) => {

    const chatRef = doc(firestore, `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}`);
    const messageRef = doc(firestore, `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}/subspace-chat-messages`, messageId);

    const newUpdatedAtTime = Date.now()
    try {
      await updateDoc(messageRef, {
        [`emotionReactions.${emojiUniCode}`]: arrayUnion(userId),
        messageHash: uuid(),
        updatedAt: newUpdatedAtTime,
        activityMessage: MsgActivityMessage.Reacted
      });

      // Fetch the updated message document
      const updatedMessageSnap = await getDoc(messageRef);

      if (updatedMessageSnap.exists()) {
        const updatedMessage = updatedMessageSnap.data();

        // Update the main chat document
        await updateDoc(chatRef, {
          lastSentMessage: updatedMessage, // Replace the lastSentMessage property with the updated message
          updatedAt: newUpdatedAtTime       // Update the updatedAt timestamp for the main chat
        });
      }

    } catch (error) {
      console.error('Error updating message: ', error);
    }

  }

  const removeEmojiReactionOnSPMsg = async ({ emojiUniCode, workspaceId, subspaceId, messageId, userId }: IRemoveEmojiReactionOnSPMsgPayload) => {

    const chatRef = doc(firestore, `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}`);
    const messageRef = doc(firestore, `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}/subspace-chat-messages`, messageId);

    const newUpdatedAtTime = Date.now()
    try {
      await updateDoc(messageRef, {
        [`emotionReactions.${emojiUniCode}`]: arrayRemove(userId),  // Adds userId to the reactions array for the specific emoji
        messageHash: uuid(),                         // Updates the messageHash for tracking purpose
        updatedAt: newUpdatedAtTime                  // Updates the updatedAt field to the current server timestamp
      });

      // Fetch the updated message document
      const updatedMessageSnap = await getDoc(messageRef);

      if (updatedMessageSnap.exists()) {
        const updatedMessage = updatedMessageSnap.data();

        // Update the main chat document
        await updateDoc(chatRef, {
          lastSentMessage: updatedMessage, // Replace the lastSentMessage property with the updated message
          updatedAt: newUpdatedAtTime       // Update the updatedAt timestamp for the main chat
        });
      }
    } catch (error) {
      console.error('Error updating message: ', error);
    }

  }
// lastseenlistner
 const listenToDirectChatLastSeen = (
  businessId: string,
  chatId: string,
  userId: string,
  callback: (data: IDirectChatUserLastSeen | null) => void
) => {
  const ref =  doc(firestore, 
    `tenants/${businessId}/direct-chats/${chatId}/direct-chat-message-user-last-seen/${userId}`
  );

   const unsub = onSnapshot(ref, (snapshot) => {
    callback(snapshot.exists() ? snapshot.data() : null);
  });

  return unsub; // ❗ IMPORTANT
};
const listenToGroupChatLastSeen = (
  businessId: string,
  chatId: string,
  callback: (users: IDirectChatUserLastSeen[]) => void
) => {
  const ref = collection(
    firestore,
    `tenants/${businessId}/workspace-chats/${chatId}/user-last-seen`
  );

  const unsub = onSnapshot(ref, (snapshot) => {
    const userLastSeenList: any = [];

    snapshot.forEach((doc) => {
      userLastSeenList.push(doc.data() as any);
    });

    callback(userLastSeenList);
  });

  return unsub; // IMPORTANT
};
const listenToSubspaceChatLastSeen = (
  businessId: string,
  chatId: string,
  wsId:string,
  callback: (users: any[]) => void
) => {
  const ref = collection(
    firestore,
    `tenants/${businessId}/workspace-chats/${chatId}/subspaces/${wsId}/user-last-seen`,
  );

  const unsub = onSnapshot(ref, (snapshot) => {
    // const userLastSeenList: IDirectChatUserLastSeen[] = [];
    const userLastSeenList: any = [];

    snapshot.forEach((doc) => {
      userLastSeenList.push(doc.data() as any);
    });

    callback(userLastSeenList);
  });

  return unsub; // IMPORTANT
};
const listenToSubSpaceLastSeen = (
  businessId: string,
  workspaceId: string,
  subspaceId: string,
  callback: (users: IDirectChatUserLastSeen[]) => void
) => {
  const ref = collection(
    firestore,
    `tenants/${businessId}/workspace-chats/${workspaceId}/subspaces/${subspaceId}/user-last-seen`
  );

  const unsub = onSnapshot(ref, (snapshot) => {
    const userLastSeenList: any[] = [];
    snapshot.forEach((doc) => {
      userLastSeenList.push(doc.data() as any);
    });
    callback(userLastSeenList);
  });

  return unsub;
};
// lastseenlistner
  return {
    listenToGroupChatLastSeen,
    listenToDirectChatLastSeen,
    listenToSubSpaceLastSeen,
    initializeDirectMessagesListner,
    loadOlderDirectChatMessagesFromFirestore,
    loadNewerDirectChatMessagesFromFirestore,
    // new
    loadOlderWsChatMessagesFromFirestore,
    loadNewerWsChatMessagesFromFirestore,
    loadLatestWsChatMessagesFromFirestore,
    // new

    // direct chat
    addEmojiReactionOnDirectMsg,
    removeEmojiReactionOnDirectMsg,
    setDirectMessageChatMessageReference,
    setWSMessageChatMessageReference,
    emptyDirectMessageChatMessageReference,
    emptyWSChatMessageReference,
    getDirectChatIdUsingUserIds,
    getDirectChatUnSeenMessageCount,
    getWsChatUnSeenMessageCount,
    setDirectChatUnSeenMessageCountZero,
    setWsChatUnSeenMessageCountZero,
    setUpdateLastSeenAt,
    setUpdateWsLastSeenAt,
    handleEditDirectMessageText,
    handleEditWSMessageText,
    handleEditSubMessageText,
    fetchDirectMessagesUntilSearched,
    handleDeleteDirectMessage,
    loadLatestDirectChatMessagesFromFirestore,
    directMsgSendHandler,
    directChatLastSeenSetHandler,
    WsChatLastSeenSetHandler,
    SubSpaceChatLastSeenSetHandler,
    getDirectChatMessagesRange,
    getWSChatMessagesRange,
    getOlderDirectChatMessages,
    getNewerDirectChatMessages,
    getOlderWSChatMessages,
    getNewerWSChatMessages,
    getNewerSubChatMessages,
    getOlderSubChatMessages,
    getSubChatMessagesRange,
    // workspace chat
    addEmojiReactionOnWSMsg,
    fetchWSAllSPByWSId,
    fetchWSLatestMessagesByWsIds,
    setRealTimeListnerForWSMessages,

    removeEmojiReactionOnWSMsg,
    handleDeleteWSMessage,

    // subspace chat
    fetchSubSpaceById,
    addEmojiReactionOnSPMsg,
    removeEmojiReactionOnSPMsg,
    handleDeleteSubMessage,
    setWSTyping,
    setDirectChatTyping,
    listenWSTypingUsers,
    listenDirectChatTypingUsers,
    setSubSpaceTyping,
    listenSubSpaceTypingUsers
  };
};
