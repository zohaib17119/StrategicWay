import { useNavigate } from 'react-router-dom';
import { MdArrowBackIosNew } from "react-icons/md";
import Styles from "./styles.module.scss"
import Button from 'src/components/common/Button'
import { domainConfig } from 'src/hooks/useDomainConfig';
const AiVideo = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/video/404_Upgrade_Package_Video.mp4"

function PageNotFoundError() {
  const navigate = useNavigate();

  return (
    <>
      <div className={Styles.MainWrapper}>
        <span className={Styles.BackButton} onClick={() => navigate(-1)}>
          <span className={Styles.BackArrow}><MdArrowBackIosNew /></span>
          <span>Back</span>
        </span>
        <div className={Styles.MainHeading} >Upgrade your Plan</div>
        <div className={Styles.MainDescription}>
          Want to access all of {domainConfig.brandName}'s powerful tools? <br />
          Upgrade now for personalized recommendations and access to more of Robi's advanced functionality.
        </div>
        <div className={Styles.ContactButton}>
          <Button
            label="Contact Us"
            variant="filled"
            size="medium"
            className="f16"
            onClick={() => window.open(domainConfig.urls.mainWebsite, '_blank', 'noopener,noreferrer')}
          />
        </div>
        <div className={Styles.UpgradeVideoMainWrapper}>
          <video src={AiVideo} className={Styles.UpgradeVideo} controls autoPlay muted loop />
        </div>
      </div>
    </>
  );
}

export default PageNotFoundError;
