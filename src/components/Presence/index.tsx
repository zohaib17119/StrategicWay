import React, { useCallback, useEffect, useMemo } from 'react';
import { subscribeToUserPresence } from '../../Services/firebase.service';
import Styles from './styles.module.scss';
import { usePresence } from 'src/hooks/usePresence';
import { IPresenceInfo, IPresenceResponseData } from 'src/types/presence';
import _ from 'lodash';

interface IPresenceInput {
  userId: string;
  businessId: string;
  showOfflineSymbol?: boolean;
  fetchFromReduxOnly?: boolean;
}

 const UserPresenceStatusComponent = ({
  userId,
  businessId,
  showOfflineSymbol = false,
  fetchFromReduxOnly = false,
}: IPresenceInput) => {
  if (!userId || !businessId) return null;

  const {
    setUserPresenceStatus,
    store: { presenceInfo },
  } = usePresence();
  const presenceId = `${userId}-${businessId}`;
  const existingUserPresence = _.find(
    presenceInfo,
    (data: IPresenceInfo) => data.presenceId == presenceId
  );

  const handleUserPresence = useCallback((status: IPresenceResponseData) => {
    setUserPresenceStatus({
      presenceId: userId + '-' + businessId,
      status: status?.state || "offline",
      lastSeen: status?.last_changed || "0",
      isSubscribedToPresence: true,
    });
  }, []);

  useEffect(() => {
    if (!userId || !businessId || existingUserPresence || fetchFromReduxOnly)
      return;
    if (existingUserPresence) return;
    const unsubscribe = subscribeToUserPresence(
      userId,
      businessId,
      handleUserPresence
    );
    return () => {
    };
  }, []);

  return (
    <React.Fragment>
      {existingUserPresence && existingUserPresence?.status == 'online' ? (
        <span className={`time ${Styles.time} ${Styles.online}`}></span>
      ) : (
        <span
          className={`time ${Styles.time} ${
            showOfflineSymbol ? Styles.offline : ''
          }`}
        ></span>
      )}
    </React.Fragment>
  );
};

export const UserPresenceStatus = React.memo(UserPresenceStatusComponent);
