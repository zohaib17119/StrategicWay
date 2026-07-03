import React, { Suspense, useEffect, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import { getInitials } from "src/utils/getInitials";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { useImageCacheStatus } from "src/hooks/useGlobal";
import { handleLoadedImage, handleUrlRedirect } from "src/store/apps/global";
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
// import Popover from 'react-bootstrap/Popover';
import { Overlay, Popover, Button } from "react-bootstrap";
// import { useNavigate } from "react-router";
import { useAuth } from "src/hooks/useAuth";
// import { useMessages } from "src/hooks/form/useMessages";
import { getUniqueString } from "src/utils/text";
import { FirebaseServiceInstance } from "src/Services/firebase.service";
import {
  IDirectMessagesList,
  
} from "src/types/chat";
import { router } from "src/routes";
interface IRenderAvatar {
  name?: string;
  image?: string;
  varaint?: "round" | "square";
  backgroundColor?: "primary" | "secondary" | "yellow" | "black" | "gray";
  size?: "xlarge" | "large" | "medium" | "small" | "x-small" | "m-small" | "x-small-2" | "very-small" | "medium-2" | "medium-3" | "xx-small";
  style?: React.CSSProperties;
  initialStyle?: React.CSSProperties;
  containerStyle?: React.CSSProperties;
  customClass?: string;
  imageUserId?: string | null;
  imageFit?: "cover" | "contain";
  primaryBorder?: boolean;
}
const RenderAvatar = ({
  varaint = "square",
  backgroundColor = "primary",
  size = "large",
  imageUserId = null,
  ...props
}: IRenderAvatar) => {
  type Status = "checking" | "valid" | "invalid";
  const cacheStatus = useImageCacheStatus(props.image);
  const [status, setStatus] = useState<Status>(() =>
    cacheStatus === "Valid" ? "valid" : cacheStatus === "inValid" ? "invalid" : "checking"
  );
  const dispatch = useDispatch<AppDispatch>();
  // const navigate = useNavigate();
  const { user } = useAuth();
  const firestore = FirebaseServiceInstance?.firestore;
    const doc = FirebaseServiceInstance?.doc;
    const getDoc = FirebaseServiceInstance?.getDoc;
      const setDoc = FirebaseServiceInstance?.setDoc;
    // const { getDirectChatIdUsingUserIds } = useMessages(null)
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
  function extractUserId(image?: string): string | null {
    if (!image) return null; // agar image undefined ya empty ho

    const match = image.match(/user\/(.*?)\/profile/);
    return match ? match[1] : null;
  }
  useEffect(() => {
    if (!props.image) {
      setStatus("invalid");
      return;
    }
    if (cacheStatus === "notLoaded") {
      setStatus("checking");

      const img = new Image();
      img.src = props.image;

      img.onload = () => {
        setStatus("valid");
        dispatch(handleLoadedImage({ imageSrc: props.image as string, validStatus: true }));
      };
      img.onerror = () => {
        setStatus("invalid");
        dispatch(handleLoadedImage({ imageSrc: props.image as string, validStatus: false }));
      };
    } else if (cacheStatus === "Valid") {
      setStatus("valid");
    } else if (cacheStatus === "inValid") {
      if (props.image) {
        dispatch(handleLoadedImage({ imageSrc: props.image, validStatus: false }));
      }
      setStatus("invalid");
    }
  }, [cacheStatus, dispatch, props.image]);

  const showLoader = status === "checking";
  const showImage = status === "valid";
  const showInitials = status === "invalid";
  const [show, setShow] = useState(false);
  const hideTimeout = useRef<NodeJS.Timeout | null>(null);
  const navigateToDirectChat = async () => {
    if (!props?.image && !imageUserId) return
    const chatMateId = imageUserId ? imageUserId : extractUserId(props?.image)
    if (!chatMateId) return
    const getDirectChatData = await getDirectChatIdUsingUserIds({
      chatCreatorId: user?._id,
      chatRecipientId: chatMateId,
      businessId: user?.businessId,
    });
    if (!getDirectChatData) return
    dispatch(handleUrlRedirect({ url:`/messages/direct/${getDirectChatData.id}`,urlstate:{
      state: {
        chatType: "direct-chat",
        to: chatMateId,
        isChatInfoAvailable: true,
        currentDirectChat: getDirectChatData,
      },
    }
    }))
      
  }
  const handleMouseEnter = () => {
    if (hideTimeout.current) {
      clearTimeout(hideTimeout.current);
    }
    setShow(true);
  };

  const handleMouseLeave = () => {
    hideTimeout.current = setTimeout(() => setShow(false), 200);
  };
  const buttonRef = useRef(null);
  const popover = (
    <Popover id="user-popover"  className="popover-profile" style={{ minWidth: 250 }}>
      <Popover.Body className="popover-profile-body">
        <div
          onMouseEnter={handleMouseEnter} // keep open
          onMouseLeave={handleMouseLeave} // close after delay
          onClick={() => { navigateToDirectChat() }}
        >

          <div className="d-flex align-items-center gap-3 cursor-pointer ">

            <div
              style={props.containerStyle}
              className={`${Styles.renderAvatarMain}  ${status === "invalid" ? Styles.bgprimary : ""} ${Styles[varaint]} ${!props?.image ? Styles[backgroundColor] : ""
                } ${Styles["m-small"]} dflexCenter ${props.customClass} ${Styles[props.customClass]}`}
            >
              {showLoader && cacheStatus === "notLoaded" && <span className={Styles.loader} />}
              {showImage && (
                <Suspense>
                  <img
                    src={props.image}
                    alt={props.name}
                    style={props.style}
                  />
                </Suspense>
              )}

              {showInitials && (
                <p style={props.initialStyle}>{getInitials(props.name)}</p>
              )}

            </div>
            <div>
              <div style={{ fontWeight: "600" }}>{props.name}</div>
            </div>
          </div>
        </div>
      </Popover.Body>
    </Popover>
  );

  return (
    <OverlayTrigger
      trigger={[]}
      placement="top"
      show={false}
      overlay={popover}
      flip={true} // automatically reposition
    >
      <div
        onMouseEnter={handleMouseEnter} // keep open
        onMouseLeave={handleMouseLeave} // close after delay
        style={{
          ...(props.primaryBorder ? { border: "1px solid var(--primary)" } : {}),
          ...props.containerStyle,
        }}
        className={`${Styles.renderAvatarMain}  ${status === "invalid" ? Styles.bgprimary : ""} ${Styles[varaint]} ${!props?.image ? Styles[backgroundColor] : ""
          } ${Styles[size]} dflexCenter ${props.customClass} ${Styles[props.customClass]}`}
      >
        {showLoader && cacheStatus === "notLoaded" && <span className={Styles.loader} />}
        {showImage && (
          <Suspense>
            <img
              src={props.image}
              alt={props.name}
              style={{ objectFit: props.imageFit ?? "contain", ...props.style }}
            />
          </Suspense>
        )}

        {showInitials && (
          <p style={props.initialStyle}>{getInitials(props.name)}</p>
        )}

      </div>
    </OverlayTrigger>
  );
};

export default RenderAvatar;