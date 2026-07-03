import { domainConfig } from "src/hooks/useDomainConfig";
import { useAuth } from "src/hooks/useAuth";
import Styles from "./styles.module.scss";

const leftSideImage = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/stretegic-Login-LeftSide.png"

const AuthSlider = () => {
  const { ThemeSettings } = useAuth();
  
  return (
    <div className={Styles.authSlider}>
      <div
        className={Styles.backgroundImage}
        style={{
          backgroundImage: `${ThemeSettings?.ai_detail?.name === "Booker" ? "linear-gradient(0deg, var(--secondary), var(--secondary))," : ""} url(${leftSideImage})`,
        }}
      />
      <img fetchPriority="high" decoding="async" src={domainConfig.logos.auth} className={`${domainConfig.isstretegic ? Styles.stretegicLogoStyle : Styles.imageLogo}`} alt={`${domainConfig.brandName} Logo`}
      />
    </div>
  );
};

export default AuthSlider;
