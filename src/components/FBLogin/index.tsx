import { getBaseUrl } from 'src/utils/SocialMediaFunc';
import Button from '../common/Button';
import { useAuth } from 'src/hooks/useAuth';


const FB_CLIENT_ID = import.meta.env.VITE_FB_CLIENT_ID;
const VITE_APP_ID = import.meta.env.VITE_APP_ID
// const REDIRECT_URI = `${import.meta.env.VITE_SOCIAL_REDIRECTION_BASE_URL}/auth/facebook/callback`;
const REDIRECT_URI = `${import.meta.env.VITE_SERVERLESS_SHARED_SOCIAL_STRATEGY_URL}/social-auth/auth/facebook/callback`;
const AUTH_URL = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${FB_CLIENT_ID}&display=popup&redirect_uri=${encodeURIComponent(
  REDIRECT_URI
)}&scope=public_profile,pages_show_list,pages_read_engagement,pages_manage_posts,read_insights,ads_management,ads_read&response_type=code&config_id=1198968018671955`

export function FBLoginButton({ onSuccess, onFailure, isConnected }: any) {
  const { user: currentUser } = useAuth()

  console.log("AUTH_URL ", `${AUTH_URL}&state=${currentUser?._id}-${currentUser?.businessId}`,);

  const origin = window.location.origin;
  console.log("State for FB Login ", currentUser?._id, currentUser?.businessId, origin);

  function openPopup() {
    const width = 500;
    const height = 600;
    const left = screen.width / 2 - width / 2;
    const top = screen.height / 2 - height / 2;

    return window.open(
      // AUTH_URL,
      `${AUTH_URL}&state=${currentUser?._id}-${currentUser?.businessId}-${VITE_APP_ID}-${origin}-${getBaseUrl(import.meta.env.VITE_SERVERLESS_SHARED_SOCIAL_STRATEGY_URL as string)}`,
      'Facebook Login',
      `toolbar=no,location=no,status=no,menubar=no,scrollbars=no,resizable=no,width=${width},height=${height},top=${top},left=${left}`
    );
  }

  function handleClick() {
    const popup = openPopup();

    const interval = setInterval(() => {
      try {
        const hash = popup?.location?.hash;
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
        // Ignore CORS errors until redirect happens
      }
    }, 500);
  }

  return (
    <>
      {/* <button onClick={handleClick} style={{ padding: '10px 20px', background: '#4267B2', color: 'white' }}>
        {isConnected ? 'Connected to Facebook' : 'Connect with Facebook'}
      </button> */}
      <Button
        label={isConnected ? 'Connected to Facebook' : 'Connect with Facebook'}
        size="large"
        onClick={handleClick}
      />
    </>
  );
}
