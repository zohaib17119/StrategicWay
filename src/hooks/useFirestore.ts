import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "src/store";
import {
  getFirestore,
  query,
  orderBy,
  startAfter,
  limit,
  where,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  deleteDoc,
  collection,
  onSnapshot,
  Unsubscribe,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { useProfile } from "src/hooks/form/useProfile";
import {
  getCurrentGroupInfo,
} from "src/store/apps/inboxChat";
import { useAuth } from "./useAuth";
type DocumentData = { [key: string]: any };

interface RealtimeUpdateCallback<T> {
  (data: any): void;
}


export const useFireStore = () => {
  const fireStore = getFirestore();
  const params = useParams();
    const { permission, user } = useAuth();

  const {
    getUserById,
    store: {},
  } = useProfile(null);

  const currentPresentInboxUsers = useSelector(
    (state: RootState) => state?.inboxChat?.inboxUsers
  );

  const currentPresentSpaceInfo = useSelector(
    (state: RootState) => state?.inboxChat?.groupInfo
  );

  const dispatch = useDispatch<AppDispatch>();

  const subscribeToRealtimeUpdatesWithPaginationInFireStore = <T>(
    collectionName: string,
    queries,
    enableInnerDataFetching: boolean = false,
    messageEmotionId: string = "",
    callback: RealtimeUpdateCallback<T>
  ): Unsubscribe => {
    let initialQuery = queries;
    return onSnapshot(initialQuery, async (querySnapshot: any) => {
      let data: any[] = [];
      querySnapshot.docChanges().forEach(async (document) => {
        const documentData = document?.doc?.data();

        // // Ignore local changes

        if (document.type === "added") {
          delete documentData?.id;
          data.push({ id: document?.doc?.id, ...documentData } as T);
        }
        if (document?.type === "modified") {
          delete documentData?.id;
          data = [{ id: document?.doc?.id, ...documentData }];
        }
      });
      if (data?.length > 0) {
        if (enableInnerDataFetching) {
          if (collectionName?.includes("messages")) {
            await fetchMessageEmotionFromFireStore(
              data,
              messageEmotionId,
              callback
            );
          } else if (collectionName?.includes("chat")) {
            await fetchMessageUserInfo(data, callback);
          } else if (collectionName?.includes("user-notification")) {
            await fetchNotificationReadInfo(data, callback);
          }
        } else {
          callback(data);
        }
      } else {
        callback([]);
      }
    });
  };

  const subscribeToRealtimeUpdatesInFireStore = (
    callback: any,
    collectionName: string
  ): Unsubscribe => {
    const collectionRef = collection(fireStore, collectionName);
    return onSnapshot(collectionRef, (querySnapshot) => {
      const data: any[] = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() } as any);
      });
      callback(data);
    });
  };

  const subscribeToSpecificRealtimeUpdates = (
    collectionName: string,
    fieldName: string,
    fieldValue: string,
    callback: any,
  ): Unsubscribe => {
    const collectionRef = collection(fireStore, collectionName);

    // Query to find the document where field "fileId" matches
    const q = query(collectionRef, where(fieldName, "==", fieldValue));

    return onSnapshot(q, (querySnapshot) => {
      if (!querySnapshot.empty) {
        const fileDoc = querySnapshot.docs[0]; // Assuming fileId is unique
        callback({ id: fileDoc.id, ...fileDoc.data() }); // Return file data
      } else {
        console.error("Document not found!");
      }
    });
  };

  const addDataInFireStore = async (
    data: any,
    collectionName: string
  ): Promise<any> => {
    try {
      const collectionRef = collection(fireStore, collectionName);
      const response = await addDoc(collectionRef, data);
      return response;
    } catch (error) {
      console.error("Error adding document: ", error);
      return error;
    }
  };

  const getDataFromFireStore = async (query: any): Promise<any[]> => {
    try {
      const collectionRef = query;
      const querySnapshot = await getDocs(collectionRef);
      const data: any[] = [];
      querySnapshot.forEach((doc) => {
        data.push({ ...(doc.data() as DocumentData), id: doc?.id } as any);
      });
      return data;
    } catch (error) {
      console.error("Error getting documents: ", error);
      return [];
    }
  };

  const getSpecificDataFromFireStore = async (collectionName: string, fieldName: string, fieldValue: string): Promise<any> => {
    let fileQuery = query(
      collection(
        fireStore,
        collectionName
      ),
      where(fieldName, "==", fieldValue)
    );
    let record = await getDataFromFireStore(fileQuery);
    if (record.length) return record[0];
    return null
  }

  const updateDataInFireStoreUsingWhere = async (
    fieldName: string,
    fieldValue: string,
    newData: Partial<unknown>,
    collectionName: string
  ): Promise<void> => {
    const collectionRef = collection(fireStore, collectionName);
    
    // Query to find the document where fileId matches
    const q = query(collectionRef, where(fieldName, "==", fieldValue));
    
    // Fetch the document(s) matching the query
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      const docRef = doc(fireStore, collectionName, querySnapshot.docs[0].id);
      await updateDoc(docRef, newData);
    } else {
      console.error("No matching document found!");
    }
  };


  const updateDataInFireStore = async (
    id: string,
    newData: Partial<unknown>,
    collectionName: string
  ): Promise<void> => {
    const docRef = doc(fireStore, collectionName, id);
    await updateDoc(docRef, newData);
  };

  const upsertDataInFirestore = async (
    id: string,
    newData: Partial<unknown>,
    collectionName: string
  ): Promise<void> => {
    const docRef = doc(fireStore, collectionName, id);
    await setDoc(docRef, newData, { merge: true });
  };
  

  const deleteDataInFireStore = async (
    id: string,
    collectionName: string
  ): Promise<void> => {
    try {
      const docRef = doc(fireStore, collectionName, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error("Error deleting document: ", error);
    }
  };

  const fetchMessageEmotionFromFireStore = async (
    data: any[],
    messageEmotionId: string,
    callback: any
  ): Promise<void> => {
    const updatedMessagesWithEmotions: any[] = [];
    const currentPresentUsers: any[] = [];
  
    // Helper function to fetch user details
    const fetchUserDetails = async (userId: string) => {
      try {
        const userDetails = await getUserById(userId, true);
        return userDetails ? {
          _id: userDetails?._id,
          businessId: userDetails?.businessId,
          profilePicUrl: userDetails?.profilePicUrl,
          firstName: userDetails?.firstName,
          lastName: userDetails?.lastName,
        } : null;
      } catch (error) {
        console.error(`Error fetching user details for userId: ${userId}`, error);
        return null;
      }
    };
  
    try {
      // Process each message and update user details
      await Promise.all(data.map(async (message) => {
        let updatedData = { ...message };
        let currentReadBy = updatedData?.readBy || {};
  
        // Update the readBy field
        Object.keys(currentReadBy).forEach((userId) => {
          if (userId === user?._id) {
            currentReadBy[userId] = true;
          }
        });
  
        updatedData["readBy"] = currentReadBy;
  
        // Update the Firestore document
        await updateDataInFireStore(
          message?.id,
          updatedData,
          `chat/${messageEmotionId || params?.id}/messages`
        );
  
        // Fetch 'from' user details
        let fromUserDetails = currentPresentInboxUsers.find((user) => user?._id === message?.from);
        if (!fromUserDetails) {
          fromUserDetails = await fetchUserDetails(message?.from);
          if (fromUserDetails) {
            currentPresentUsers.push(fromUserDetails);
          }
        }
        message["from"] = fromUserDetails;
  
        // Fetch 'to' user details if applicable
        if (message?.to) {
          let toUserDetails = currentPresentInboxUsers.find((user) => user?._id === message?.to);
          if (!toUserDetails) {
            toUserDetails = await fetchUserDetails(message?.to);
            if (toUserDetails) {
              currentPresentUsers.push(toUserDetails);
            }
          }
          message["to"] = toUserDetails;
        }
  
        updatedMessagesWithEmotions.push(message);
      }));
  
      // Sort and return the updated messages
      callback(updatedMessagesWithEmotions.sort(
        (a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ));
    } catch (error) {
      console.error("Error processing messages:", error);
      callback([]); // Return empty array in case of error
    }
  };
  

  const fetchMessageUserInfo = async (
    data: any[],
    callback: any
  ): Promise<void> => {
    let updatedMessagesWithUserDetails: any[] = [];
    const currentPresentUsers: any[] = [];
    if (data?.length > 0) {
      let result = data?.map(async (message, index) => {
        if (message?.workspaceId == "") {
          let filteredMembers : any[];
          filteredMembers = Object.entries(message?.members);
          if(filteredMembers?.length > 1){
            filteredMembers = filteredMembers.filter(([userId, value]) => userId !== user?._id && value === true)
            .reduce((acc, [userId]) => {
              acc[userId] = true;
              return acc;
            }, {});
          } else if (filteredMembers?.length == 1){
            filteredMembers = filteredMembers.reduce((acc, [userId]) => {
              acc[userId] = true;
              return acc;
            }, {});
          } else {
            filteredMembers = [];
          }
          for (const key in filteredMembers) {
            let messages = { ...message };
            const findUserInLocal = currentPresentInboxUsers?.filter(
              (user) => user?._id == key
            );
            if (findUserInLocal?.length == 0) {
              let userDetails = await getUserById(key, true);
              let saturatedUserDetails = {
                _id: userDetails?._id,
                businessId: userDetails?.businessId,
                profilePicUrl: userDetails?.profilePicUrl,
                firstName: userDetails?.firstName,
                lastName: userDetails?.lastName,
              };
              messages["members"] = {
                [key]: saturatedUserDetails,
              };
              updatedMessagesWithUserDetails.push(messages);
              currentPresentUsers?.push(saturatedUserDetails);
            } else {
              messages["members"] = {
                [key]: findUserInLocal[0],
              };
              updatedMessagesWithUserDetails.push(messages);
            }
          }
        } else if (message?.workspaceId !== "") {
          let currentChat = { ...message };
          let params = message?.workspaceId;
          let findCurrentSpacePresentInLocalStorage =
            currentPresentSpaceInfo?.workspaceId?._id == message?.workspaceId;
          const { payload } = await dispatch(getCurrentGroupInfo(params));
          let workspaceDetail =
            payload?.groupDetail?.length > 0 ? payload?.groupDetail[0] : null;
          currentChat["workspaceId"] = workspaceDetail
            ? workspaceDetail?.workspaceId
            : null;
          updatedMessagesWithUserDetails.push(currentChat);
        }
      });
      await Promise.all(result);
    }
    callback(updatedMessagesWithUserDetails);
  };
  const fetchNotificationReadInfo = async (
    data: any[],
    callback: any
  ): Promise<void> => {
    let updatedNotificationsWithReadStatus: any[] = [];
    let result = await data?.map(async (notification, index) => {
      let notificationReadQuery = query(
        collection(
          fireStore,
          `user-notification/${notification?.id}/notification-reads`
        ),
        where("userId", "==", user?._id)
      );
      let emotions = await getDataFromFireStore(notificationReadQuery);

      let allNotifications = {
        ...notification,
        isRead: emotions?.length > 0 ? true : false,
      };
      updatedNotificationsWithReadStatus?.push(allNotifications);
    });
    await Promise.all(result);
    callback(
      updatedNotificationsWithReadStatus?.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    );
  };
// new code

async function migrateConversations() {
  // Get all old conversation-direct docs
  const tenantId = "66b6b16eeb02b55711d8052c"
  const db = getFirestore();
  const oldConvSnap = await getDocs(collection(db, "conversation-direct"));

  for (const convDoc of oldConvSnap.docs) {
    const convData = convDoc.data();

    // Copy main conversation JSON to new location
    await setDoc(
      doc(db, "tenants", tenantId, "direct-chats", convDoc.id),
      convData
    );

    // Copy messages subcollection → direct-chat-messages
    const messagesSnap = await getDocs(
      collection(db, "conversation-direct", convDoc.id, "messages")
    );
    for (const msgDoc of messagesSnap.docs) {
      await setDoc(
        doc(db, "tenants", tenantId, "direct-chats", convDoc.id, "direct-chat-messages", msgDoc.id),
        msgDoc.data()
      );
    }

    // Copy user-last-seen subcollection (name unchanged)
    const lastSeenSnap = await getDocs(
      collection(db, "conversation-direct", convDoc.id, "user-last-seen")
    );
    for (const seenDoc of lastSeenSnap.docs) {
      await setDoc(
        doc(db, "tenants", tenantId, "direct-chats", convDoc.id, "direct-chat-message-user-last-seen", seenDoc.id),
        seenDoc.data()
      );
    }
  }

  console.log("✅ Migration completed for tenants:", tenantId);
}

// new code


  const addDataWithCustomIdInFireStore = async (
    data: any,
    collectionName: string,
    customId: string
  ): Promise<any> => {
    try {
      // Get a reference to the document with the custom ID
      const docRef = doc(fireStore, collectionName, customId);
  
      // Set the document with the custom ID and data
      await setDoc(docRef, data);
  
      return { id: customId, ...data }; // Return the custom ID and data for confirmation
    } catch (error) {
      console.error("Error adding document: ", error);
      return error;
    }
  };








  return {
    fireStore,
    subscribeToRealtimeUpdatesWithPaginationInFireStore,
    subscribeToRealtimeUpdatesInFireStore,
    subscribeToSpecificRealtimeUpdates,
    addDataInFireStore,
    getDataFromFireStore,
    getSpecificDataFromFireStore,
    updateDataInFireStore,
    updateDataInFireStoreUsingWhere,
    deleteDataInFireStore,
    query,
    orderBy,
    startAfter,
    limit,
    where,
    addDoc,
    getDocs,
    updateDoc,
    doc,
    deleteDoc,
    collection,
    onSnapshot,
    serverTimestamp,
    addDataWithCustomIdInFireStore,
    upsertDataInFirestore,
    migrateConversations
  };
};
