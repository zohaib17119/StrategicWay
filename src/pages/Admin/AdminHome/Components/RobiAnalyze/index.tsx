const RobiIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/RobiAiColorfullIcon.png";
import Button from 'src/components/common/Button';
import Styles from './style.module.scss';
import { useNavigate } from 'react-router-dom';
import { useRobiAi } from 'src/hooks/useRobiAi';
import IconButton from 'src/components/common/IconButton';
import { FiLock } from 'react-icons/fi';

interface IRobiDataAnalyze{
  buttonText?: string;
  disabledAnalyzeBtn?: boolean;
  fetchDashboardAnalysis?: () => Promise<void>;
  analysisLoader?: boolean;
  lock?: boolean;
}

function RobiDataAnalyze({buttonText, disabledAnalyzeBtn, fetchDashboardAnalysis, analysisLoader, lock}: IRobiDataAnalyze) {

  const navigate = useNavigate();
  const { handleRobiQueryChange, robiQuery } = useRobiAi();

  const handleClick = async () => {
    if (fetchDashboardAnalysis) {
      await fetchDashboardAnalysis();
    } else {
      navigate('/dashboardanalysis');
    }
  };
  return (
    <>
      <div className={`${Styles.RobiROute}`}>
        <div className={Styles.RobiMessageMain}>
          <div className={Styles.RobiMessageImage}>
            <img fetchPriority="high" decoding="async"src={RobiIcon} alt="Robi Icon" />
          </div>
          <input
            type="text"
            value={robiQuery}
            onChange={(e) => {handleRobiQueryChange(e)}}
            className={Styles.RobiInput}
            placeholder={`${disabledAnalyzeBtn ? "Not enough data for analysis" :  "Ask Robi a specific question about your data (optional)" }`}
            disabled={disabledAnalyzeBtn || analysisLoader || lock}
          />
        </div>
        {lock ? (
          <Button 
            label={`${buttonText? buttonText : 'Analyze Data'}`} 
            customClasses={`resButton ${buttonText? "robiReAnalyzDataBtn" : "robiAnalyzDataBtn"} `} 
            disable={lock}
            icon={
              <IconButton
                icon={<FiLock className={`${Styles.lockIcon} f17 c-black`} />}
                content="Upgrade to get access"
                customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                tooltipPlacement="auto"
            />
            }
          />
        ):(
          <Button 
            label={`${buttonText? buttonText : 'Analyze Data'}`} 
            customClasses={`${buttonText? "robiReAnalyzDataBtn" : "robiAnalyzDataBtn"}`} 
            onClick={handleClick}
            disable={disabledAnalyzeBtn || analysisLoader}
          />
        )}
      </div>
    </>
  );
}

export default RobiDataAnalyze;