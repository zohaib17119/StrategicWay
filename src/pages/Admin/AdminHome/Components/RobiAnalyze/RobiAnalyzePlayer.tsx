const RobiIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/RobiAiColorfullIcon.png";
import Button from 'src/components/common/Button';
import Styles from './style.module.scss';
import { useNavigate } from 'react-router-dom';

interface IRobiAnalyzePlayer{
  BtnText?: string;
  sportsTeam?: string;
  data?: any;
}

function RobiAnalyzePlayer({BtnText,sportsTeam, data}:IRobiAnalyzePlayer) {
  
  const navigate = useNavigate();
  const handleClick = () => {
    const PlayerSlug = data?.data?.meta?.slug;
    navigate(`/playeranalysis/${PlayerSlug}/${sportsTeam}`);
  }
  return (
    <>
      <div className={`${Styles.RobiROute} `} >
        <div className={Styles.RobiMessageMain}>
          <div className={Styles.RobiMessageImage}>
            <img fetchPriority="high" decoding="async"src={RobiIcon} />
          </div>
          <div className={Styles.RobiMessage}>
            Ask Robi a specific question about your data (optional)
          </div>
        </div>
        <Button label={`${BtnText? BtnText : "Analyze Player"}`} customClasses='robiAnalyzDataBtn' onClick={handleClick}  />
      </div>
    </>
  )
}

export default RobiAnalyzePlayer