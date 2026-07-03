import axios from 'axios';
import { initializeApp } from 'firebase/app';
import { getAuth, signOut, signInWithCustomToken } from 'firebase/auth';
import { getDatabase, set, ref, serverTimestamp, onValue, onDisconnect, Database, off, DatabaseReference, goOffline, goOnline } from 'firebase/database';
import { firebaseConfig } from 'src/config/firebase';
import { IPresenceResponseData } from 'src/types/presence';
import FirebaseNotificationApiService from './firebaseNotification.service';
import cookies from 'src/utils/cookies';
import { documentId, Unsubscribe } from 'firebase/firestore';

import { Firestore, getFirestore, getDoc, onSnapshot,collection, doc, where, query, getDocs, limit, orderBy, startAfter, arrayUnion, arrayRemove, updateDoc, setDoc, getCountFromServer, deleteDoc } from 'firebase/firestore';



const firebaseAuthBaseUrl = `${import.meta.env.VITE_FIREBASE_AUTH_SERVICE_URL}`;

const isOfflineForDatabase = {
    state: 'offline',
    last_changed: serverTimestamp(),
};

const isOnlineForDatabase = {
    state: 'online',
    last_changed: serverTimestamp(),
};



class FirebaseServiceSingleton {
    private static instance: FirebaseServiceSingleton;
    public firebaseApp;
    public realTimeDatabase: Database;
    public firebaseAuth;

    public firestore: Firestore;
    public collection = collection;
    public onSnapshot = onSnapshot;
    public unsubscribe: Unsubscribe;
    public doc = doc;
    public where = where;
    public limit = limit;
    public orderBy = orderBy;
    public query = query;
    public getDocs = getDocs;
    public startAfter = startAfter;
    public arrayUnion = arrayUnion;
    public arrayRemove = arrayRemove;
    public updateDoc = updateDoc;
    public getDoc = getDoc;
    public setDoc = setDoc;
    public deleteDoc = deleteDoc;
    public documentId = documentId;
    public getCountFromServer = getCountFromServer;


    private constructor() {
        const initializedApp = initializeApp(firebaseConfig);
        this.firebaseApp = initializedApp;
        this.realTimeDatabase = getDatabase(initializedApp);
        this.firebaseAuth = getAuth(initializedApp);
        this.firestore = getFirestore(initializedApp);
    }

    public static getInstance(): FirebaseServiceSingleton {
        if (!FirebaseServiceSingleton.instance) {
            FirebaseServiceSingleton.instance = new FirebaseServiceSingleton();
        }
        return FirebaseServiceSingleton.instance;
    }

    private async loginToFirebaseUsingCustomToken(token: string): Promise<string> {
        try {
            const firebaseCustomToken = await this.getFirebaseCustomToken(token);
            return firebaseCustomToken;
        } catch (error) {
            console.error("Error during sign-in:", error);
            throw error;
        }
    }

    public async makeUserOnline(token: string) {
        try {
            await goOnline(this.realTimeDatabase)
            const firebaseCustomToken = await this.loginToFirebaseUsingCustomToken(token);
            const userCredential = await signInWithCustomToken(this.firebaseAuth, firebaseCustomToken);
            const uid = userCredential.user.uid;

            const userStatusDatabaseRef = ref(this.realTimeDatabase, '/status/' + uid);
            const connectedRef = ref(this.realTimeDatabase, '.info/connected');
            onValue(connectedRef, async (snapshot) => {
                if (snapshot.val() === false) {
                    return;
                }else {
                    // Set the user's status to online
                    this.putRealtimeDb('/status/' + uid, isOnlineForDatabase);
                }


                // If we're connected (signaled by `.info/connected`), then set up our presence state.
                onDisconnect(userStatusDatabaseRef).set(isOfflineForDatabase)
                .then(() => {
                    set(userStatusDatabaseRef, isOnlineForDatabase);
                  })
                  .catch((error) => {
                    console.error("Could not establish onDisconnect event:", error);
                });
            });
        } catch (error) {
            console.error("Error during user online setup:", error);
        }
    }

    public putRealtimeDb(key: string, data: any) {
        return set(ref(this.realTimeDatabase, key), data).catch((error) => {
            console.error("Error updating Realtime Database:", error);
        });
    }

    private async getFirebaseCustomToken(token: string): Promise<string> {
        try {
            const result = await axios.post(`${firebaseAuthBaseUrl}/auth/api/v1/custom-token`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            return result?.data?.result as string;
        } catch (error) {
            console.error("Error getting custom token:", error);
            throw error;
        }
    }

    private async setUserOffline(uid: string) {
        await this.putRealtimeDb('/status/' + uid, isOfflineForDatabase);
        return goOffline(this.realTimeDatabase);
    }

    public async logoutFromFirebase() {
        const user = this.firebaseAuth.currentUser;
        const userDeviceIdentifier = cookies.get("userDeviceIdentifier");
        if (user) {
            const uid = user.uid;
            await this.setUserOffline(uid);
            await signOut(this.firebaseAuth);
            if (userDeviceIdentifier) {
                await FirebaseNotificationApiService.unRegisterDevice({userDeviceIdentifier:userDeviceIdentifier})
              }
        } else {
            console.log("No user is currently signed in.");
        }
    }


    public getUserPresenceReference(userId: string, businessId: string) : DatabaseReference {
    const uid = userId + "-" + businessId;
    return ref(this.realTimeDatabase, `/status/${uid}`);
    }
}

export const FirebaseServiceInstance = FirebaseServiceSingleton.getInstance();



// Function to subscribe to user presence status changes
export const subscribeToUserPresence = (
  userId: string,
  businessId: string,
  callback: (val: any) => void
) => {
  const firestore = FirebaseServiceInstance.firestore || getFirestore();
  const docRef = doc(
    firestore,
    `tenants/${businessId}/users/${userId}/presenceSummary/data`
  );

  // Firestore real-time subscription
  const unsubscribe = onSnapshot(
    docRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const refine = snapshot.data()
        const refineData = {state : refine?.status,
             last_changed: new Date(refine?.updatedAt)?.getTime(),
        }

        callback(refineData);
      } else {
        callback(null);
      }
    },
    (error) => {
      console.error("Firestore presence listener error:", error);
    }
  );

  // Return cleanup function
  return () => {
    unsubscribe();
  };
};


export type CloudFirestoreUnsubscribe  = Unsubscribe;