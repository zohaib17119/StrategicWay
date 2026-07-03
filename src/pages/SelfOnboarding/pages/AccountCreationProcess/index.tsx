import { useRef } from "react";
import Styles from "./styles.module.scss";
import Heading from "src/components/common/Heading";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useBusinessSelfOnboarding } from "src/hooks/form/useBusinessSelfOnboarding";
import { domainConfig } from "src/hooks/useDomainConfig";

const AccountCreationProcess = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const businessId = params.get('businessId') || "";
  const subdomain = params.get('subdomain') || "";
  const hasNavigatedRef = useRef(false);
  const { AccountCreationProcess } = useBusinessSelfOnboarding();

  const goToNextStep = async () => {
    hasNavigatedRef.current = true;
    try {
      await AccountCreationProcess({ baseUrl: `https://${domainConfig?.baseAppDomain ?? "stretegic.app"}`, businessId });
      const subdomainQuery = subdomain ? `&subdomain=${encodeURIComponent(subdomain)}` : "";
      navigate(`/auth/domain-provisioning?businessId=${businessId}${subdomainQuery}`);
    } catch (error) {
      hasNavigatedRef.current = false;
      console.error('Failed to update onboarding status:', error);
    }
  };

  return (
    <>
      <Heading
        label={`Great Job!`}
        variant="heading4"
        className="text-start  c-primary graphik-reg"
      />
      <Heading
        label={`We're building your account.`}
        variant="heading1"
        className="text-start"
      />
      <Heading
        label={`This should only take a couple of minutes.`}
        variant="heading5"
        className="text-start c-gray2 graphik-reg mb-5"
      />
      <div>
        <Heading
          label="Discover how Fused Intelligence™ enables leaders to strategically enhance operational efficiency, drive revenue growth, and propel brand performance, in order to achieve market dominance."
          variant="heading3"
          className="f17 graphik-reg my-5"
        />
        <div className={Styles.demoVideo}>
          <video
            autoPlay
            muted
            playsInline
            src={domainConfig?.isstretegic ? "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/video/stretegic-general.mp4" : "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/video/stretegic-intelligence.mp4"}
            width="100%"
            height="300"
            controls
            preload="auto"
            onEnded={goToNextStep}
          />
        </div>
      </div>
    </>
  );
};

export default AccountCreationProcess;
