import Styles from "./styles.module.scss";

interface SurveyReportCardProps {
  variant: string;
  surveyName: string;
  percentage: string;
  status: string;
}
const SurveyReportCard = ({ variant = "secondary", surveyName, percentage, status }: SurveyReportCardProps) => {
  return (
    <div className={`${Styles.surveyBox} ${Styles[variant]}`}>
      <div className={Styles.SurveyName}> {surveyName === "No Data Found" ? "No Data Found" : ("All " + surveyName) + " " + ((surveyName?.toLowerCase()?.includes("survey")) ? "" : "Survey")}</div>
      <div className={Styles.SurveyPercentage}>{percentage}%</div>
      <div className={Styles.SurveyStatus}>{status ? status : "Complete"}</div>
    </div>
  );
}

export default SurveyReportCard;
