import { useCallback, useEffect, useRef, useState } from 'react';
import cookies from 'src/utils/cookies';
import { FirebasePresenceV2Service, PresenceSessionHandle, PresenceStatusV2 } from 'src/Services/firebasePresenceV2.service';

interface AccountSyncPresenceOptions {
  userId?: string | null;
  businessId?: string | null;
}

export const useAccountSyncPresence = ({
  userId,
  businessId,
}: AccountSyncPresenceOptions) => {
  const sessionRef = useRef<PresenceSessionHandle | null>(null);
const [firstTime,setFirstTime] = useState(true)
  // dispose karne ka helper
  const disposeSession = useCallback(async () => {
    if (sessionRef.current) {
      try {
        await sessionRef.current.update({
          status: 'offline',
          appState: 'background',
          updateLastActiveAt: false,
        })
        await sessionRef.current.dispose().then().catch((error)=>{
          console.log("second error", error)
        });;
        console.log("Session disposed manually on logout");
      } catch (error) {
        console.error("Failed to dispose session manually", error);
      }
    }
  }, []);

  useEffect(() => {
    const accessToken = cookies.get('accessToken');

    if (!userId || !businessId || !accessToken) {
      return;
    }

    let disposed = false;
    const initialAppState =
      document.visibilityState === 'visible' ? 'foreground' : 'background';

    FirebasePresenceV2Service.createSession({
      token: accessToken,
      businessId,
      userId,
      initialAppState,
    })
      .then((session) => {
        if (disposed) {
          session.dispose();
          return;
        }
        sessionRef.current = session;
      })
      .catch((error) => {
        console.error('Failed to initialise presence session', error);
      });

    return () => {
    if(firstTime){
      setFirstTime(false)
    }else{
      disposed = true;
      console.log("ho chuka")
      disposeSession()
    }
    };
  }, [userId, businessId]);

  useEffect(() => {
    const handleVisibility = () => {
      const session = sessionRef.current;
      if (!session) return;

      const isForeground = document.visibilityState === 'visible';
      const status: PresenceStatusV2 = isForeground ? 'online' : 'offline';
      const appState = isForeground ? 'foreground' : 'background';

      session
        .update({
          status,
          appState,
          updateLastActiveAt: isForeground,
        })
        .catch((error) => {
          console.error('Failed to update presence state', error);
        });
    };

    handleVisibility();

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleVisibility);
    window.addEventListener('blur', handleVisibility);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleVisibility);
      window.removeEventListener('blur', handleVisibility);
    };
  }, []);

  return { disposeSession }; // 👈 expose kar raha hai
};

