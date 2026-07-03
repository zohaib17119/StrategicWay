import { getBaseUrl } from 'src/utils/SocialMediaFunc';
import Button from '../common/Button';
import { useAuth } from 'src/hooks/useAuth';

const FB_CLIENT_ID = import.meta.env.VITE_FB_CLIENT_ID;
const VITE_APP_ID = import.meta.env.VITE_APP_ID
// const REDIRECT_URI = `${import.meta.env.VITE_SOCIAL_REDIRECTION_BASE_URL}/auth/instagram/callback`;
const REDIRECT_URI = `${import.meta.env.VITE_SERVERLESS_SHARED_SOCIAL_STRATEGY_URL}/social-auth/auth/instagram/callback`;
const AUTH_URL = `https://www.instagram.com/oauth/authorize?force_reauth=true&client_id=1835471667367305&redirect_uri=${encodeURIComponent(
  REDIRECT_URI
)}&response_type=code&scope=instagram_business_basic%2Cinstagram_business_content_publish%2Cinstagram_business_manage_insights`;


export function InstagramLoginButton({ onSuccess, onFailure, isConnected }: any) {
  const { user: currentUser } = useAuth()
  const origin = window.location.origin;
  console.log("State for Insta Login ", currentUser?._id, currentUser?.businessId, origin);

  function openPopup() {
    const width = 500;
    const height = 600;
    const left = screen.width / 2 - width / 2;
    const top = screen.height / 2 - height / 2;

    return window.open(
      // AUTH_URL,
      `${AUTH_URL}&state=${currentUser?._id}-${currentUser?.businessId}-${VITE_APP_ID}-${origin}-${getBaseUrl(import.meta.env.VITE_SERVERLESS_SHARED_SOCIAL_STRATEGY_URL as string)}`,
      'Instagram Login',
      `toolbar=no,location=no,status=no,menubar=no,scrollbars=no,resizable=no,width=${width},height=${height},top=${top},left=${left}`
    );
  }

  function handleClick() {
    const popup = openPopup();

    const interval = setInterval(() => {
      try {
        const url = popup?.location?.href;

        if (!popup || popup.closed) {
          clearInterval(interval);
          onFailure?.('Popup closed');
        }

        if (url && url.includes("code=")) {
          const code = new URL(url).searchParams.get("code");
          popup?.close();
          clearInterval(interval);

          if (code) {
            onSuccess?.(code);
          } else {
            onFailure?.("No code returned");
          }
        }
      } catch (err) {
        // Ignore cross-origin error until redirected
      }
    }, 500);
  }

  return (
    <Button
      label={isConnected ? 'Connected to Instagram' : 'Connect with Instagram'}
      onClick={handleClick}
      size="large"
    />
  );
}
