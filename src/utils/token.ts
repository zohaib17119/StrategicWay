import { jwtDecode } from "jwt-decode";

export const isJWTValid = (token: string) => {
    
    let isValid = false

    try {

        const decoded = jwtDecode(token);
        const expiryDate = new Date(decoded.exp * 1000);
        const todayDate = new Date();

        if (expiryDate > todayDate) {
            isValid = true
        }

    } catch (error) {
        console.log(error, "error")

    }



    return isValid
}