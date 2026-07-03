import { useNavigate } from "react-router-dom";
import Styles from "./styles.module.scss";
import { AppDispatch } from "src/store";
import { useMemo, useState } from "react";
import { IassociatedUserIds } from "src/types/userAssociation";
import { getInitials } from "src/utils/getInitials";
import { handleRemoveWorkspaceRoom } from "src/store/apps/workspace";
import { use100Ms } from "src/hooks/use100Ms";
import { useDispatch } from "react-redux";
import Button from 'src/components/common/Button'

interface IGroup {
  profileImage?: string;
  notificationMessage?: string;
  messageTime?: string;
  action?: any;
  redirectUrl?: string;
  senderDetail?: IassociatedUserIds;
  isRead?: boolean;
  RedirectState?: any;
  buttonAction?: any;
  clickAction?: any;
  notificationBodyMessage?: string;
  notificationType?: string;
}

function GroupNotification({
  redirectUrl,
  isRead,
  profileImage,
  senderDetail,
  notificationMessage,
  messageTime,
  RedirectState,
  buttonAction,
  clickAction,
  notificationBodyMessage,
  notificationType,
}: IGroup) {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { leaveRoom } = use100Ms();
  const [isImageValid, setIsImageValid] = useState(false);

  const handleButtonClick = () => {
    // Only leave the 100ms room if the notification explicitly routes to a
    // different workspace page. Non-workspace notification clicks should not
    // disconnect the current 100ms session.

    const currentRoom = localStorage.getItem("workspaceRoom")
      ? JSON.parse(localStorage.getItem("workspaceRoom")).workspaceId
      : "";

    // Safely parse the redirect URL to inspect pathname and query params
    let newWorkspaceId: string | null = null;
    let isWorkspaceRoute = false;
    try {
      const url = new URL(redirectUrl, window.location.origin);
      // Support both query keys used across the app
      newWorkspaceId = url.searchParams.get("workspace_id") || url.searchParams.get("id");
      // Treat both workspace families as workspace routes
      isWorkspaceRoute = url.pathname.startsWith("/workspacesfile") || url.pathname.startsWith("/matchupfile");
    } catch {
      // If URL parsing fails, fallback to default navigate without leaving
      isWorkspaceRoute = false;
    }

    // Only leave when navigating to a workspace route AND the workspace id is different
    if (isWorkspaceRoute && newWorkspaceId && currentRoom && currentRoom !== newWorkspaceId) {
      leaveRoom();
      dispatch(handleRemoveWorkspaceRoom());
    }

    navigate(redirectUrl, { state: RedirectState });
  };

  useMemo(() => {
    if (profileImage) {
      const img = new Image();
      img.src = profileImage;
      img.onload = () => setIsImageValid(true);
      img.onerror = () => setIsImageValid(false);
    } else {
      setIsImageValid(false);
    }
  }, [profileImage]);

  const fullName = `${senderDetail?.firstName ?? ""} ${senderDetail?.lastName ?? ""}`.trim();
  const renderedMessage = (notificationMessage ?? notificationBodyMessage)?.replace("{Name}", `<b>${fullName}</b>`);

  return (
    <>
      <div className={`${Styles.NotificationMainWrapper}`} onClick={notificationType === "WORKSPACE" ? handleButtonClick : () => navigate(redirectUrl, { state: RedirectState })}>
        <div className="d-flex gap-2 align-items-center">
          <div className={Styles.ProfileImage}>
            {isImageValid ? (
              <img fetchPriority="high" decoding="async"src={profileImage} />
            ) : (
              <p className={Styles.avatarStyling}> {getInitials(senderDetail?.firstName + " " + senderDetail?.lastName)} </p>
            )}
          </div>
          <div>
            <div
              className={`${Styles.NotificationMessage} ${isRead ? Styles.Readed : null}`}
              dangerouslySetInnerHTML={{ __html: renderedMessage }}
            />
            <div className={Styles.NotificationTime}>{messageTime}</div>
          </div>
        </div>

        <div>
          <div className="d-flex align-items-center justify-content-center me-5">
            {!isRead && !buttonAction ? <div className={Styles.ReadCircle} /> : null}
          </div>
          {buttonAction ?
            <div className={`${Styles.ActionButton}`}>
              <Button
                label={buttonAction?.buttonText}
                variant={isRead ? "outlined" : "filled"}
                color={isRead ? "primary" : "secondary"}
                onClick={notificationType === "WORKSPACE" ? handleButtonClick : () => navigate(redirectUrl, { state: RedirectState })}
              />
            </div>
            : null}
        </div>
      </div>
    </>
  );
}

export default GroupNotification;
