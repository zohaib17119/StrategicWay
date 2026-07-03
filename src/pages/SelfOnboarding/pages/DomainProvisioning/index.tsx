import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Heading from "src/components/common/Heading";
import Button from "src/components/common/Button";
import Styles from "./styles.module.scss";
import { useBusinessSelfOnboarding } from "src/hooks/form/useBusinessSelfOnboarding";
import { domainConfig } from "src/hooks/useDomainConfig";
const LoaderGif = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/stretegic-loader.gif";

const POLL_INTERVAL_MS = 30000;
const TIMEOUT_MS = 10 * 60 * 1000;

const getBaseDomain = () => {
  return domainConfig?.baseAppDomain ?? "stretegic.app";
};

const DomainProvisioning = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { checkResourceStatus } = useBusinessSelfOnboarding();
  const businessId = params.get("businessId") || "";
  const subdomainFromParams = params.get("subdomain") || "";
  const subdomain = subdomainFromParams.trim();
  const [timedOut, setTimedOut] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [creationFailed, setCreationFailed] = useState(false);
  const startTimeRef = useRef<number>(Date.now());
  const pollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelledRef = useRef(false);

  useEffect(() => {
    cancelledRef.current = false;

    if (!businessId) {
      navigate("/auth/login", { state: { fromOnboarding: true }, replace: true });
      return;
    }

    if (!subdomain) {
      setError("Subdomain is required to check provisioning status.");
      return;
    }

    const checkStatus = async (): Promise<boolean> => {
      try {
        const payload = await checkResourceStatus(subdomain);
        const data = payload?.data;
        const status = data?.status;
        const conclusion = data?.conclusion;
        const found = data?.found;
        if (found === false || (found && status === "completed" && conclusion === "failure")) {
          if (!cancelledRef.current) {
            setCreationFailed(true);
            cancelledRef.current = true;
            if (pollTimeoutRef.current) {
              clearTimeout(pollTimeoutRef.current);
              pollTimeoutRef.current = null;
            }
          }
          return true;
        }
        if (found && status === "completed" && conclusion === "success") {
          if (!cancelledRef.current) {
            const subdomainQuery = subdomain ? `&subdomain=${encodeURIComponent(subdomain)}` : "";
            navigate(`/auth/self-onboarding/onboarding-complete?businessId=${encodeURIComponent(businessId)}${subdomainQuery}`, { replace: true });
          }
          return true;
        }
      } catch (e) {
        setError("Unable to check status. You can continue to sign in when ready.");
      }
      return false;
    };

    const scheduleNext = () => {
      if (cancelledRef.current) return;
      if (Date.now() - startTimeRef.current >= TIMEOUT_MS) {
        setTimedOut(true);
        return;
      }
      pollTimeoutRef.current = setTimeout(() => {
        if (cancelledRef.current) return;
        checkStatus().then((ready) => {
          if (!ready && !cancelledRef.current) scheduleNext();
        });
      }, POLL_INTERVAL_MS);
    };

    checkStatus().then((ready) => {
      if (!ready && !cancelledRef.current) scheduleNext();
    });

    return () => {
      cancelledRef.current = true;
      if (pollTimeoutRef.current) {
        clearTimeout(pollTimeoutRef.current);
        pollTimeoutRef.current = null;
      }
    };
  }, [businessId, subdomain, navigate]);

  useEffect(() => {
    if (Date.now() - startTimeRef.current >= TIMEOUT_MS) setTimedOut(true);
    const t = setInterval(() => {
      if (Date.now() - startTimeRef.current >= TIMEOUT_MS) {
        setTimedOut(true);
        clearInterval(t);
      }
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const handleContinueToSignIn = () => {
    if (subdomain) {
      const baseDomain = getBaseDomain();
      window.location.href = `https://${subdomain}.${baseDomain}`;
    } else {
      navigate("/auth/login", { state: { fromOnboarding: true }, replace: true });
    }
  };

  const supportUrl = domainConfig?.urls?.helpAndSupport ?? domainConfig?.urls?.mainWebsite ?? "#";

  return (
    <div className={Styles.wrapper}>
      <div className={Styles.card}>
        {creationFailed ? (
          <>
            <Heading
              label="Domain creation failed"
              variant="heading2"
              className="mb-3"
            />
            <p className="f18 graphik-reg c-gray2 mb-4">
              We couldn’t set up your domain at this time. Please contact support for assistance.
            </p>
            <div className="mt-4">
              <a
                href={supportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="c-primary f16 graphik-medium"
              >
                Contact support
              </a>
            </div>
          </>
        ) : (
          <>
            <Heading
              label="Setting up your personalized experience"
              variant="heading2"
              className="mb-3"
            />
            <p className="f18 graphik-reg c-gray2 mb-4">
              This will only take a moment.
            </p>
            {!timedOut ? (
              <>
                <div className={Styles.loaderContainer}>
                  <img src={LoaderGif} alt="Loader" />
                  <p className="f16 graphik-reg c-gray2 mb-2"> loading... </p>
                </div>
                <p className="f16 graphik-reg c-gray2 mt-3">
                  You’ll be redirected to sign in as soon as it’s ready.
                </p>
                {error && <p className="f14 graphik-reg c-red mt-2">{error}</p>}
              </>
            ) : (
              <>
                <p className="f16 graphik-reg c-gray2 mb-3">
                  Taking longer than usual? You can go to sign in and try your domain when it’s ready.
                </p>
                <div className="mt-4">
                  <Button
                    type="button"
                    variant="filled"
                    color="black"
                    label="Continue to sign in"
                    size="medium"
                    className="graphik-medium px-5"
                    onClick={handleContinueToSignIn}
                  />
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DomainProvisioning;
