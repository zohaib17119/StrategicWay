import Button from "../common/Button";
import { useAuth } from "src/hooks/useAuth";

const TIKTOK_CLIENT_ID = import.meta.env.VITE_TIKTOK_CLIENT_ID
const TIKTOK_REDIRECT_URI = `${import.meta.env.VITE_SOCIAL_REDIRECTION_BASE_URL}/auth/tiktok/callback`
const TIKTOK_AUTH_URL = `https://www.tiktok.com/v2/auth/authorize?client_key=${TIKTOK_CLIENT_ID}&response_type=code&scope=user.info.basic,user.info.profile,video.upload,video.publish,video.list&redirect_uri=${TIKTOK_REDIRECT_URI}`;

export function TikTokConnect({
  onSuccess,
  onFailure,
  isConnected,
}) {
    const { user: currentUser } = useAuth()
  
  function openPopup() {
    const width = 400;
    const height = 600;
    const left = screen.width / 2 - width / 2;
    const top = screen.height / 2 - height / 2;

    return window.open(
      `${TIKTOK_AUTH_URL}&state=${currentUser?._id}-${currentUser?.businessId}`,
      "tiktok_login_popup",
      `toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=${width}, height=${height}, top=${top}, left=${left}`
    );
  }

  function handleClick() {
    polling(openPopup());
  }

  function polling(popup) {
    const pollingInterval = setInterval(() => {
      if (!popup || popup.closed || popup.closed === undefined) {
        clearInterval(pollingInterval);
        onFailure?.("Popup was closed");
      }

      try {
        const url = popup.location.href;
        if (url.includes("code=")) {
          const urlParams = new URL(url).searchParams;
          const token = urlParams.get("code");

          clearInterval(pollingInterval);
          popup.close();

          if (token) {
            onSuccess?.(token);
          } else {
            onFailure?.("Token missing in redirect URL");
          }
        }
      } catch (err) {
        // cross-origin restriction while popup is on tiktok.com (expected)
      }
    }, 500);
  }

  const icon = (
    <svg height="24" viewBox="0 0 24 24" style={{ marginRight: "10px" }}>
      <path
        d="M12.48 0h3.623c.267 2.292 1.95 4.005 4.205 4.278V8.09c-1.258.12-2.377-.135-3.458-.726v8.578c0 4.975-4.215 7.877-8.33 6.83-2.41-.623-4.327-2.768-4.63-5.248-.383-3.25 1.545-6.225 4.43-7.108v3.875c0 2.135 2.577 3.24 4.17 1.745.502-.47.87-1.238.87-2.038V0h.12z"
        fill="#000"
      />
    </svg>
  );

  return (
    <>
      <Button
        label={!isConnected ? "Connect with TikTok" : "Connected"}
        size="large"
        onClick={handleClick}
      />
    </>
  );
}
