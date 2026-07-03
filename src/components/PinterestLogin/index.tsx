import Button from "../common/Button";

const PINTEREST_CLIENT_ID = import.meta.env.VITE_PINTEREST_CLIENT_ID
const PINTEREST_REDIRECT_URI = `${import.meta.env.VITE_SOCIAL_REDIRECTION_BASE_URL}/auth/pinterest/callback`
const PINTEREST_AUTH_URL = `https://www.pinterest.com/oauth/?response_type=code&client_id=${PINTEREST_CLIENT_ID}&redirect_uri=${PINTEREST_REDIRECT_URI}&scope=boards:read,boards:write,pins:read,pins:write&state=customstate123`;

export function PinterestConnect({
  onSuccess,
  onFailure,
  isConnected,
}) {
  function openPopup() {
    const width = 400;
    const height = 600;
    const left = screen.width / 2 - width / 2;
    const top = screen.height / 2 - height / 2;

    return window.open(
      PINTEREST_AUTH_URL,
      "pinterest_login",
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
        onFailure?.("Popup closed");
      }

      try {
        const url = popup.location.href;
        if (url.includes("code=")) {
          const token = new URL(url).searchParams.get("code");
          clearInterval(pollingInterval);
          popup.close();

          if (token) {
            onSuccess?.(token);
          } else {
            onFailure?.("Missing token");
          }
        }
      } catch (err) {
        // wait until redirected to our domain
      }
    }, 500);
  }

  const icon = (
    <svg width="24" height="24" viewBox="0 0 24 24" style={{ marginRight: "12px" }}>
      <path
        fill="#e60023"
        d="M12 0C5.372 0 0 5.373 0 12a11.997 11.997 0 008.096 11.39c-.112-.96-.212-2.438.045-3.49.232-.99 1.496-6.298 1.496-6.298s-.381-.761-.381-1.885c0-1.764 1.023-3.082 2.296-3.082 1.082 0 1.603.812 1.603 1.785 0 1.088-.692 2.715-1.048 4.224-.3 1.265.635 2.296 1.88 2.296 2.255 0 3.987-2.379 3.987-5.808 0-3.035-2.182-5.157-5.293-5.157-3.608 0-5.725 2.705-5.725 5.497 0 1.089.42 2.257.946 2.892.106.128.122.24.092.368-.099.398-.32 1.265-.365 1.44-.056.232-.18.281-.418.168-1.552-.726-2.519-3.003-2.519-4.839 0-3.933 2.859-7.548 8.25-7.548 4.334 0 7.708 3.09 7.708 7.22 0 4.313-2.719 7.79-6.49 7.79-1.27 0-2.465-.66-2.873-1.438l-.782 2.975c-.285 1.095-1.062 2.466-1.586 3.3a12.011 12.011 0 003.574.544C18.628 24 24 18.627 24 12S18.627 0 12 0z"
      />
    </svg>
  );

  return (
    <>
      <Button
          label={!isConnected ? "Connect with Pinterest" : "Connected"}
          size="large"
          onClick={handleClick}
        />
    </>
  );
}
