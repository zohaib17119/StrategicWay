import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Styles from "./styles.module.scss";

function SurveyCardSkeleton() {
  return (
    <div className={Styles.surveyCard}>
      <div className={Styles.surveyContent}>
        <Skeleton height={20} width="80%" className={Styles.surveyTitle} />
        <Skeleton height={16} width="100%" count={2} className={Styles.surveyDescription} />
      </div>
      <Skeleton height={44} width="100%" className={Styles.takeSurveyButton} />
    </div>
  );
}

export default SurveyCardSkeleton;

