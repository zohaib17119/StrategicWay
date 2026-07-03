import { getBaseUrl } from 'src/utils/SocialMediaFunc';
import Button from '../common/Button';
import { useAuth } from 'src/hooks/useAuth';

const LINKEDIN_CLIENT_ID = import.meta.env.VITE_LINKEDIN_CLIENT_ID;
// const REDIRECT_URI = `${import.meta.env.VITE_SOCIAL_REDIRECTION_BASE_URL}/auth/linkedin/callback`;
const REDIRECT_URI = `${import.meta.env.VITE_SERVERLESS_SHARED_SOCIAL_STRATEGY_URL}/social-auth/auth/linkedin/callback`;
const AUTH_URL = `https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=${LINKEDIN_CLIENT_ID}&redirect_uri=${REDIRECT_URI}&scope=openid+profile+w_member_social+email`;
const VITE_APP_ID = import.meta.env.VITE_APP_ID

export function LinkedInLoginButton({ onSuccess, onFailure, isConnected }: any) {

  console.log("LinkedIn Login Button REDIRECT_URI ", import.meta.env.VITE_SOCIAL_REDIRECTION_BASE_URL);

  const { user: currentUser } = useAuth()
  const origin = window.location.origin;
  console.log("State for LinkedIn Login ", currentUser?._id, currentUser?.businessId, origin);

  function openPopup() {
    const width = 500;
    const height = 600;
    const left = screen.width / 2 - width / 2;
    const top = screen.height / 2 - height / 2;


    return window.open(
      // AUTH_URL,
      `${AUTH_URL}&state=${currentUser?._id}-${currentUser?.businessId}-${VITE_APP_ID}-${origin}-${getBaseUrl(import.meta.env.VITE_SERVERLESS_SHARED_SOCIAL_STRATEGY_URL as string)}`,
      'LinkedIn Login',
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
          onFailure?.("Popup closed");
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
      } catch (_) {
        // ignore CORS until redirect
      }
    }, 500);
  }

  return (
    <>
      {/* <button onClick={handleClick} style={{ background: '#0077B5', color: 'white', padding: '10px 20px' }}>
        {isConnected ? 'Connected to LinkedIn' : 'Connect with LinkedIn'}
      </button> */}
      <Button
        label={isConnected ? 'Connected to LinkedIn' : 'Connect with LinkedIn'}
        size="large"
        onClick={handleClick}
      />
    </>
  );
}
