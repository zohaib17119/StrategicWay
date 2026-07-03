import { createContext, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import NotificationService from "src/Services/firebaseNotification.service";
import { useAuth } from "src/hooks/useAuth";
import { useFireStore } from "src/hooks/useFirestore";
import { useToast } from "src/hooks/useToast";
import { INotification, NotificationContextValues } from "src/types/notification";
import { playSound } from "src/utils/playSound";
import _, { uniq } from 'lodash';
import { IassociatedUserIds, IuserAssociation } from "src/types/userAssociation";
import { useRef } from "react";

const notificationSound = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/NotificationSound/notificationsound.mp3";

const defaultProvider: NotificationContextValues = {
  unreadCount: 0,
  notifications: [],
  setUnreadCount: () => null,
  attachFirebaseRealTimeListenerForNotifications: () => Promise.resolve(),
  hasMoreInboxItems: true,
  markNotificationsAsRead: () => Promise.resolve(),
  getUnreadNotificationAndUpdateStatus: () => Promise.resolve(),
  userDetails: null,
  userDetailsLoading: true
};

const NotificationContext = createContext(defaultProvider);

const NotificationProvider = () => {

  const { user, userProfiles, fetchAssociationsByIdsIfMissing } = useAuth();

  const [notifications, setNotifications] = useState<INotification[]>([]);
  const [userDetails, setUserDetails] = useState<IuserAssociation | null>(null);
  const [userDetailsLoading, setUserDetailsLoading] = useState(true);
  const [newAssociate, setNewAssociates] = useState<string[]>([]);
  const [hasMoreInboxItems, setHasMoreInboxItems] = useState<boolean>(defaultProvider.hasMoreInboxItems);
  const [unreadCount, setUnreadCount] = useState(0);
  const requestedUserIds = useRef<Set<string>>(new Set());
  const toast = useToast();
  const { fireStore, collection, query, where, orderBy, startAfter, limit, subscribeToRealtimeUpdatesWithPaginationInFireStore } = useFireStore();


  const getUnreadNotificationCount = async () => {
    try {
      let response = await NotificationService.unreadNotificationCount();
      if (response?.data?.statusCode === 200) {
        setUnreadCount(response?.data?.result?.UnReadNotificationCount);
      }
    } catch (error) {
      console.log(error, "error");
    }
  };

  const getUnreadNotificationAndUpdateStatus = async (fetchedNotifications: INotification[]) => {
    let unreadnotificationIds = fetchedNotifications?.map((notification: INotification) => {
      if (!notification?.isRead) return notification?.id;
    })?.filter((element) => element !== undefined);

    if (unreadnotificationIds?.length) {
      await markNotificationsAsRead({ notificationIds: unreadnotificationIds });
    }
  };

  const attachFirebaseRealTimeListenerForNotifications = async (lastDocument = null,) => {
    const collectionRef = collection(fireStore, `user-notification`);
    let queries = query(
      collectionRef,
      where("recipientUserId", "==", user?._id),
      orderBy("createdAt", "desc"),
      limit(20)
    );

    if (lastDocument) {
      queries = query(
        collectionRef,
        where("recipientUserId", "==", user?._id),
        orderBy("createdAt", "desc"),
        startAfter(lastDocument),
        limit(10)
      );
    }

    const unsubscribe = subscribeToRealtimeUpdatesWithPaginationInFireStore(
      `user-notification`,
      queries,
      false,
      "",
      async (fetchedNotifications) => {
        //using window object due to react hook limitations in scopes
        if (window?.location?.pathname === "/notification") {
          getUnreadNotificationAndUpdateStatus(fetchedNotifications);
        }
        if (fetchedNotifications?.length === 0) return setHasMoreInboxItems(false);

        setNotifications((currentNotification) => {
          if (currentNotification?.length === 0) {
            let missingVals = getMissingValues(fetchedNotifications[0])
            if (missingVals?.length) setNewAssociates(missingVals)
            return [...fetchedNotifications];
          }
          else if (currentNotification?.length > 0) {
            const currentSavedNotification = fetchedNotifications?.length === 1 ? fetchedNotifications[0] : null;
            if (!currentSavedNotification) {
              return [...currentNotification, ...fetchedNotifications];
            }
            let notificationindex = currentNotification?.findIndex((notification) => notification?.id === currentSavedNotification.id);
            if (notificationindex !== -1) {
              let allnotification = [...currentNotification];
              allnotification[notificationindex] = currentSavedNotification;
              return allnotification;
            } else {
              let missingVals = getMissingValues(fetchedNotifications[0])
              if (missingVals?.length) setNewAssociates(missingVals)
              //using window object due to react hook limitations in scopes
              if (window?.location?.pathname !== "/notification") {
                playSound(notificationSound);
                const senderdetail = userProfiles?.find((el: IassociatedUserIds) => el?._id === fetchedNotifications[0]?.createdBy);
                if (senderdetail) {
                  if (window?.location?.pathname === fetchedNotifications[0]?.pushNotificationData?.inAppRedirect) return
                  toast?.open({
                    type: fetchedNotifications[0].pushNotificationData?.type,
                    title: fetchedNotifications[0]?.title,
                    message: fetchedNotifications[0]?.body,
                    senderId: fetchedNotifications[0]?.createdBy,
                    userName: senderdetail?.firstName + " " + senderdetail?.lastName,
                    businessId: fetchedNotifications[0]?.businessId,
                    url: fetchedNotifications[0]?.pushNotificationData?.inAppRedirect,
                    state: fetchedNotifications[0]?.pushNotificationData?.state
                  });
                  setUnreadCount((i) => i + 1);

                }
              }
              return [...fetchedNotifications, ...currentNotification];
            }
          }
        });
      }
    );
    return () => {
      unsubscribe();
    };
  };

  useEffect(() => {
    attachFirebaseRealTimeListenerForNotifications()
    getUnreadNotificationCount();
  }, []);

  const markNotificationsAsRead = async (data: { notificationIds: string[] }) => {
    const uniqueIds = uniq(data?.notificationIds)
    try {
      await NotificationService.markNotificationAsRead({ notificationIds: uniqueIds });
      
      setUnreadCount((prevCount) => {
        const newCount = Math.max(0, prevCount - uniqueIds.length);
        return newCount;
      });
      
      // Update the notifications state to mark them as read locally
      setNotifications((prevNotifications) => 
        prevNotifications.map((notification) => 
          uniqueIds.includes(notification.id) 
            ? { ...notification, isRead: true }
            : notification
        )
      );
      
    } catch (error) {
      console.log(error, "error");
    }
  };

  // User Association methods start
  const getMissingValues = (newNotification = null) => {
    let result: string[] = [];
    let convertToIds = userProfiles?.map((el: IassociatedUserIds) => el?._id) || [];
    if (newNotification) {
      let findNewUserId = convertToIds.find((el: string) => el === newNotification.createdBy);
      if (!findNewUserId && !requestedUserIds.current.has(newNotification.createdBy)) {
        result = [newNotification.createdBy];
      }
    } else {
      const notificationSenderUserIds = _.uniqBy(notifications, 'createdBy')
        .map(notification => notification.createdBy)
        .filter(id => id && !requestedUserIds.current.has(id));
      // Find values that exist in array2 but not in array1
      result = _.difference(notificationSenderUserIds, convertToIds);
    }
    return result;
  };

  const checkForUserDetail = async () => {
    try {
      setUserDetailsLoading(true);
      if (newAssociate?.length) {
        newAssociate.forEach(id => requestedUserIds.current.add(id));
        await fetchAssociationsByIdsIfMissing(newAssociate);
      }
      setNewAssociates([]);
    } catch (error) {
      console.log(error, "error");
    }
  };


  useEffect(() => {
    if (!newAssociate?.length) return;
    checkForUserDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [newAssociate]);

  useEffect(() => {
    if (userProfiles?.length) {
      let missingVals = getMissingValues();
      setNewAssociates(missingVals);
    }
  }, [userProfiles]);

  // User Association methods end
  const values = {
    unreadCount,
    setUnreadCount,
    notifications,
    attachFirebaseRealTimeListenerForNotifications,
    hasMoreInboxItems,
    markNotificationsAsRead,
    userDetails,
    userDetailsLoading,
    getUnreadNotificationAndUpdateStatus
  };

  return <NotificationContext.Provider value={values}><Outlet /></NotificationContext.Provider>;
};

export { NotificationContext, NotificationProvider };
