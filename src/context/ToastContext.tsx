import React, { useState, useMemo, createContext, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Toast } from '../components/CustomToast';
import { ToastValues } from 'src/types/toast';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from 'src/hooks/useAuth';
import { useAccountSyncPresence } from 'src/hooks/useAccountSyncPresence';
import { generateUniqueId } from 'src/utils/uniqueId';
import { getFCMToken } from 'src/config/firebase';
import { toast } from 'react-toastify';
import { getDeviceInfo } from 'src/utils/getDeviceInfo';
import { IRegisterDeviceForNotification } from 'src/types/notification';
import { useNotification } from 'src/hooks/form/useNotification';
import { useAppSelector } from 'src/store';
import { useDispatch } from 'react-redux';
import { handleUrlRedirect } from 'src/store/apps/global';

interface ToastContent {
    id: string;
    content: ToastValues;
}

interface ToastContextType {
    open: (content: ToastValues) => void;
}

export const ToastContext = createContext<ToastContextType | undefined>(undefined);

function generateUEID(): string {
    let first = Math.floor(Math.random() * 46656);
    let second = Math.floor(Math.random() * 46656);
    let firstStr = ('000' + first.toString(36)).slice(-3);
    let secondStr = ('000' + second.toString(36)).slice(-3);
    return firstStr + secondStr;
}

export const ToastProvider: React.FC = () => {
      const redirectURL = useAppSelector((state) => state.global.directChatRedirectURL);
  const directChatRedirectState = useAppSelector((state) => state.global.directChatRedirectState);
        const { registerDeviceForNotification } = useNotification()
    
        const { user } = useAuth()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useAccountSyncPresence({
        userId: user?._id,
        businessId: user?.businessId,
    });
    
    const [toasts, setToasts] = useState<ToastContent[]>([]);

    const open = (content: ToastValues) => {
        setToasts((currentToasts) => [
            { id: generateUEID(), content },
            ...currentToasts,
        ]);
    };

    const close = (id: string) => {
        setToasts((currentToasts) =>
            currentToasts?.filter((toast) => toast.id !== id)
        );
    };

    const contextValue = useMemo(() => ({ open }), []);
    useEffect(()=>{
        if(!user) return
        getNotPermision()
    },[user])
      const getNotPermision = async () => {
            const perm = await Notification.requestPermission();
            console.log("perm ", perm);
    
            if (perm === "granted") {
                if (!user || !user._id || !user.businessId) {
                    console.warn("Cannot register device without valid user context");
                    return perm;
                }
    
                try {
                    const storedDeviceId = localStorage.getItem("deviceId");
                    const deviceId = storedDeviceId ?? generateUniqueId(10);
                    if (!storedDeviceId) {
                        localStorage.setItem("deviceId", deviceId);
                    }
    
                    let pushToken = localStorage.getItem("pushToken")
                    if (!pushToken) {
                        const fetchedToken = await getFCMToken();
                        console.log("fetchToken",fetchedToken)
                        if (fetchedToken) {
                            pushToken = fetchedToken;
                            // localStorage.setItem("pushToken", fetchedToken);
                        }
                    }
    
                    if (!pushToken) {
                        // toast.error("Unable to retrieve push notification token");
                        return perm;
                    }
    
                    const envVars = import.meta.env as Record<string, string | undefined>;
                    const pushProvider = envVars.VITE_NOTIFICATION_PROVIDER ?? "firebase";
    
                    const deviceInfo = getDeviceInfo();
                    const payload: IRegisterDeviceForNotification = {
                        userId: user._id,
                        businessId: user.businessId,
                        deviceId,
                        push: {
                            provider: pushProvider,
                            token: pushToken,
                            tokenUpdatedAt: new Date().toISOString(),
                        },
                        device: deviceInfo,
                        status: "ACTIVE",
                        lastSeenAt: new Date().toISOString(),
                    };
    
                    await registerDeviceForNotification(payload);
                } catch (error) {
                    console.error("Failed to register device for notifications", error);
                    toast.error("Failed to register device for notifications");
                }
            }
    
            return perm;
        }

    useEffect(()=>{
        if(redirectURL && redirectURL !== ""){
    //                 (`/messages/direct/${getDirectChatData.id}`, {
    //   state: {
    //     chatType: "direct-chat",
    //     to: chatMateId,
    //     isChatInfoAvailable: true,
    //     currentDirectChat: getDirectChatData,
    //   },
    // });
            navigate(redirectURL,directChatRedirectState)
            dispatch(handleUrlRedirect({url:"",urlState:null}))
        }
    },[redirectURL])

    return (
        <ToastContext.Provider value={contextValue}>
            <Outlet></Outlet>
            {createPortal(
                <div
                    style={{
                        position: "fixed",
                        top: "1rem",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "min(92vw, 540px)",
                        maxWidth: "540px",
                        zIndex: "99",
                    }}
                >
                    {toasts.map((toast) => (
                        <Toast key={toast?.id} id={toast?.id} close={() => close(toast?.id)}>
                            {toast?.content}
                        </Toast>
                    ))}
                </div>,
                document.body
            )}
        </ToastContext.Provider>
    );
};
