import { initializeApp } from "firebase/app";
import { getMessaging, getToken, deleteToken } from "firebase/messaging";

export const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTHDOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECTID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGEBUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGINGSENDERID,
    appId: import.meta.env.VITE_FIREBASE_APPID,
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENTID
};

// Initialize Firebase app
let app: any = null;
let messaging: any = null;

// Lazy initialization - only when needed
const initializeFirebase = () => {
    if (!app) {
        app = initializeApp(firebaseConfig);
        messaging = getMessaging(app);
    }
    return { app, messaging };
};

// export const getFCMToken = async () => {
//     try {
//         const { messaging,app } = initializeFirebase();
//         console.log("messageconsole", messaging)
//         // return await getToken(messaging, { vapidKey: import.meta.env.VITE_FIREBASE_VAPIEDKEY });
//     //    const tokenval =  await getToken(messaging, { vapidKey: "BHc2MMJiI3z0vPbE0_jw9KI0e3V2VS0VHT0h0HV-xVrOqJE6yphUfAGgXCSqeXnknIYf7IDopav0btnSIIarzx0" });
//        const tokenval =  await getToken(messaging, { vapidKey: "BHc2MMJiI3z0vPbE0_jw9KI0e3V2VS0VHT0h0HV-xVrOqJE6yphUfAGgXCSqeXnknIYf7IDopav0btnSIIarzx0" });
//        console.log("val",tokenval) 
//        return tokenval
//     } catch (error) {
//         console.error('Error getting FCM token:', error);
//         return null;
//     }
// };

export const getFirebaseMessaging = () => {
    const { messaging } = initializeFirebase();
    return messaging;
};

export const deleteFCMToken = async () => {
    try {
        const messaging = getFirebaseMessaging();
        const result = await deleteToken(messaging);
        console.log("FCM token deleted:", result);
        return result;
    } catch (error) {
        console.error("Error deleting FCM token:", error);
        return null;
    }
};


export const getFCMToken = async () => {
    try {
        const { messaging } = initializeFirebase();

        const swUrl = `/firebase-messaging-sw.js?${new URLSearchParams(
            firebaseConfig
        ).toString()}`;
        const registration = await navigator.serviceWorker.register(swUrl);

        const token = await getToken(messaging, {
            vapidKey: import.meta.env.VITE_FIREBASE_VAPIEDKEY,
            serviceWorkerRegistration: registration,
        });

        console.log("TOKEN =>", token);
        return token;
    } catch (err) {
        console.error("TOKEN ERROR:", err);
        return null;
    }
};

// Export app getter for other uses
export const getFirebaseApp = () => {
    const { app } = initializeFirebase();
    return app;
};
