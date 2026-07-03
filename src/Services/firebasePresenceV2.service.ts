import axios from 'axios';
import {
  DatabaseReference,
  OnDisconnect,
  goOnline,
  onDisconnect,
  ref,
  serverTimestamp,
  set,
  update
} from 'firebase/database';
import { signInWithCustomToken } from 'firebase/auth';
import { FirebaseServiceInstance } from './firebase.service';
import { generateUniqueId } from 'src/utils/uniqueId';

const firebaseAuthBaseUrl = `${import.meta.env.VITE_FIREBASE_AUTH_SERVICE_URL}`;

export type PresenceStatusV2 = 'online' | 'offline';
export type PresenceAppStateV2 = 'foreground' | 'background';

export interface PresenceSessionUpdate {
  status?: PresenceStatusV2;
  appState?: PresenceAppStateV2;
  updateLastActiveAt?: boolean;
}

export interface PresenceSessionParams {
  token: string;
  businessId: string;
  userId: string;
  initialAppState?: PresenceAppStateV2;
}

const createPresenceSnapshot = ({
  status,
  appState,
}: {
  status: PresenceStatusV2;
  appState: PresenceAppStateV2;
}) => {
  const timestamp = serverTimestamp();
  return {
    status,
    appState,
    lastActiveAt: timestamp,
    last_changed: timestamp,
  };
};

const getPresenceReference = (businessId: string, userId: string): DatabaseReference => {
  const database = FirebaseServiceInstance.realTimeDatabase;
  const storedDeviceId = localStorage.getItem("deviceId");
  const deviceId = storedDeviceId ?? generateUniqueId(10);
  if (!storedDeviceId) {
    localStorage.setItem("deviceId", deviceId);
  }
  return ref(database, `tenants/${businessId}/users/${userId}/devices/${deviceId}`);
};

const requestFirebaseCustomToken = async (accessToken: string): Promise<string> => {
  const response = await axios.post(
    `${firebaseAuthBaseUrl}/auth/api/v1/custom-token`,
    {},
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  const token = response?.data?.result;
  if (!token) {
    throw new Error('Unable to retrieve Firebase custom token');
  }
  return token as string;
};

const ensureFirebaseAuthentication = async (accessToken: string) => {
  const auth = FirebaseServiceInstance.firebaseAuth;
  if (!auth.currentUser) {
    const firebaseCustomToken = await requestFirebaseCustomToken(accessToken);
    await signInWithCustomToken(auth, firebaseCustomToken);
  }
};

class BusinessPresenceSession {
  private businessId: string;
  private userId: string;
  private presenceRef: DatabaseReference;
  private disconnectHandler: OnDisconnect | null = null;

  private constructor(params: { businessId: string; userId: string }) {
    this.businessId = params.businessId;
    this.userId = params.userId;
    this.presenceRef = getPresenceReference(this.businessId, this.userId);
  }

  public static async create({
    token,
    businessId,
    userId,
    initialAppState = 'foreground',
  }: PresenceSessionParams): Promise<BusinessPresenceSession> {
    const database = FirebaseServiceInstance.realTimeDatabase;
    await goOnline(database);
    await ensureFirebaseAuthentication(token);

    const session = new BusinessPresenceSession({ businessId, userId });

    const initialStatus: PresenceStatusV2 = initialAppState === 'foreground' ? 'online' : 'offline';

    const onlineSnapshot = createPresenceSnapshot({
      status: initialStatus,
      appState: initialAppState,
    });

    const offlineSnapshot = createPresenceSnapshot({
      status: 'offline',
      appState: 'background',
    });

    session.disconnectHandler = onDisconnect(session.presenceRef);
    await session.disconnectHandler.set(offlineSnapshot);
    await set(session.presenceRef, onlineSnapshot);

    return session;
  }

  public async update({
    status,
    appState,
    updateLastActiveAt = true,
  }: PresenceSessionUpdate) {
    const payload: Record<string, unknown> = {};

    if (status) {
      payload.status = status;
    }

    if (appState) {
      payload.appState = appState;
    }

    if (updateLastActiveAt) {
      payload.lastActiveAt = serverTimestamp();
    }

    payload.last_changed = serverTimestamp();

    await update(this.presenceRef, payload);
  }

  public async dispose() {
    const offlineSnapshot = createPresenceSnapshot({
      status: 'offline',
      appState: 'background',
    });

    if (this.disconnectHandler) {
      await this.disconnectHandler.cancel();
    }

    await set(this.presenceRef, offlineSnapshot);
  }
}

export const FirebasePresenceV2Service = {
  createSession: BusinessPresenceSession.create,
};

export type PresenceSessionHandle = Pick<BusinessPresenceSession, 'update' | 'dispose'>;
