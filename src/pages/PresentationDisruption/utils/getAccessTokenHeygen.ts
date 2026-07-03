import axios from "axios";
import cookies from "src/utils/cookies";

const VITE_APP_BASE_URL = import.meta.env.VITE_APP_BASE_URL;


export const getAccessTokenHeygen = async () => {
    let accessToken = cookies.get("accessToken");
    let token = await axios.get(`${VITE_APP_BASE_URL}/heygen/fetchAccesToken`, {
        headers: {
            'Authorization': `Bearer ${accessToken}`
        }
    })

    return token.data.data
} 