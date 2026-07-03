import { lazy } from "react";
import Styles from "./styles.module.scss";
const TooltipCustom = lazy(() => import("src/components/common/TooltipCustom"));

function GoalReportCard({ variant = 'secondary', ...props }) {

  return (
    <div className={`${Styles.surveyBox} ${Styles[variant]}`}>
      <div className={`${Styles.GoalToolTip}`}>
        <TooltipCustom
          content={
            <div className={Styles.AdjustTheFontFamilyForTooltip}>{props.InfoMessage}</div>
          }
          key="Survey-tooltip-1"
          customClass={""}
        />
      </div>
      <div className={Styles.surveyContent}>
        <h4 className={Styles.surveyCatt}> {props.survey_name}</h4>
        <p className={`${Styles.surveyNumber} mt-1`}> {props.achieve_perc}%
          <span className={Styles.CountGoals}> {props.status ? props.status : '5 GOALS'}
          </span></p>
      </div>
    </div>
  );
}

export default GoalReportCard;