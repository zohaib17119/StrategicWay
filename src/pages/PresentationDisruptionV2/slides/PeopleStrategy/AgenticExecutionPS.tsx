import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom";

const AgenticExecutionPS = ({ Variables }) => {
  return (
    <div className={Styles.slideMain}>
      <div className={Styles.TitleContainer}>
        <h2 className={Styles.Title}>{Variables?.Title}</h2>
      </div>
      <div className={`${Styles.BulletContainer} ${Styles.AgenticExecution}`}>
          <h4>
            Real-time alerts based on {Variables?.CultureSignal} and {Variables?.EngagementShift}
            Smart recommendations surfaced from {Variables?.InsightEngine}
            Nudges and task generation triggered by {Variables?.ThresholdsCrossed}
            Pulse surveys deployed through {Variables?.FeedbackMechanism}
            Change progress tracked in {Variables?.ExecutionDashboard}
          </h4>
      </div>
      <div className={Styles.BottomContainer}>
        <h4>{Variables?.Client_Name}</h4>
      </div>
    </div>
  );
};

export default AgenticExecutionPS;