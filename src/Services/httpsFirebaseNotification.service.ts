import axios from "axios";
import cookies from "src/utils/cookies";

const FirebaseNotificationInstance = axios.create({
    baseURL: import.meta.env.VITE_FIREBASE_NOTIFICATION_SERVICE_URL,
});

FirebaseNotificationInstance.interceptors.request.use(function (config: any) {
    const storedToken = cookies.get("accessToken");
    return {
        ...config,
        headers: {
            authorization: storedToken ? `Bearer ${storedToken}` : null,
        },
    };
});

export default FirebaseNotificationInstance;
