import { Spinner } from "react-bootstrap";
import moment from "moment";
import InfiniteScroll from "react-infinite-scroll-component";
import Styles from "./styles.module.scss";
import { useNotification } from "src/hooks/useNotification";
import GroupNotification from "src/components/common/GroupNotification";
import { FileStorage } from "src/Services/FileStorage.service";
import { IassociatedUserIds } from "src/types/userAssociation";
import { useEffect, useState } from "react";
import { useAuth } from "src/hooks/useAuth";
import CreateNewDirectChatModal from "src/Layout/AppSidebar/InboxTab/DirectChat/CreateNewDirectChatModal";

const Notification = () => {
  const { attachFirebaseRealTimeListenerForNotifications, setUnreadCount, getUnreadNotificationAndUpdateStatus, notifications, hasMoreInboxItems, userDetails, userDetailsLoading,unreadCount } = useNotification()
  const {userProfiles} =useAuth()
  useEffect(()=>{
 if (window?.location?.pathname == "/notification") {
  getUnreadNotificationAndUpdateStatus([...notifications])
  if(notifications?.length && unreadCount){
    if(unreadCount && unreadCount >= notifications?.length){
      setUnreadCount( unreadCount - notifications?.length || 0)
    }
  }
 }
  },[notifications])
  const [showMessageModal,setShowMessageModal] = useState(false)
  return (
    // hhhhhhhh
    <div className="my-3">
      <div className={`${Styles.MainHeading} d-flex align-items-center`}>Notifications
        <button
        onClick={()=>{setShowMessageModal(true)}}
        className={`${Styles.MainButton} rounded-pill px-5 py-2 ms-5`}>
          Message +
        </button>
      </div>
      <div>
        {!notifications?.length && !userDetailsLoading ? <h5 className="text-center c-primary">No Notifications Found!</h5> :
          <InfiniteScroll
            dataLength={notifications?.length || 8}
            next={() => {
              const lastNotificationDocument = notifications[notifications?.length - 1];
              attachFirebaseRealTimeListenerForNotifications(lastNotificationDocument?.createdAt);
            }}
            endMessage={
              <p className={Styles.loadingComMsg}>
                You Have Seen All Of The Notifications...
              </p>
            }
            hasMore={hasMoreInboxItems}
            loader={userDetailsLoading && (
              <div className={Styles.loader}>
                <Spinner animation="border" />
              </div>

            )}
            height={"auto"}
            className={`${Styles.messagesBody} scrollbar-none `}
            scrollableTarget="containerElement"
          >
            {notifications?.length ? notifications?.map((notification, index) => {
              return (
                <GroupNotification
                  key={index}
                  senderDetail={userProfiles?.find((el: IassociatedUserIds) => el?._id === notification.createdBy)}
                  profileImage={FileStorage.userProfileGet(notification.businessId, notification.createdBy)}
                  notificationMessage={notification?.pushNotificationData?.notificationMessage}
                  notificationBodyMessage={notification?.pushNotificationData?.body}
                  RedirectState={notification?.pushNotificationData?.state}
                  notificationType={notification?.pushNotificationData?.notificationType}
                  messageTime={moment(notification?.createdAt).fromNow()}
                  redirectUrl={notification?.pushNotificationData?.inAppRedirect}
                  isRead={notification?.isRead}
                  buttonAction={notification?.pushNotificationData?.button_action}
                  clickAction={notification?.pushNotificationData?.click_action}
                />
              )
            }) : null}
          </InfiniteScroll>}
      </div>
      <CreateNewDirectChatModal
      show={showMessageModal}
      onHide={()=>{setShowMessageModal(false)}}
      />
    </div >
  );
};

export default Notification;
