import Styles from "./styles.module.scss";
import Heading from "../common/Heading";
import { Trimmer } from "src/utils/trimmer";

interface UserSurveyCardProps {
  surveyTitle: string;
  surveyDescription: string;
  surveyStatus: string;
}

const UserSurveyCard = ({ surveyTitle, surveyDescription, surveyStatus, }: UserSurveyCardProps) => (
  <div className={Styles.surveyCard}>
    <div className={Styles.contentLeft}>
      <h4 className={Styles.title}>{Trimmer(surveyTitle, 20)}</h4>
      <p>{Trimmer(surveyDescription, 70)}</p>
    </div>
    <div className={Styles.contentRight}>
      <Heading label="STATUS" variant="heading5" />
      <p className={Styles[surveyStatus]}>{surveyStatus === "IN_PROGRESS" ? "IN PROGRESS" : surveyStatus}</p>
    </div>
  </div>
);

export default UserSurveyCard;
