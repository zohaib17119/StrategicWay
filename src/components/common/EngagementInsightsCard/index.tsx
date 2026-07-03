import { memo } from "react";
import Heading from "../Heading";
import Styles from "./styles.module.scss";
import moment from "moment";

interface EngagementInsightsCardProps {
  InsightsHeading?: string,
  InsightsDescription?: string,
  Label?: string,
  Date?: string,
  onClick?: any
}

function EngagementInsightsCard({ Label, InsightsHeading, InsightsDescription, Date, onClick }: EngagementInsightsCardProps) {

  return (
    <>
      <div className={`${Styles.InsightCardMain} `} onClick={onClick}>
        <Heading label={Label} className={Styles.FunctionHeading} variant="heading6" />
        <Heading label={InsightsHeading} className={`${Styles.InsightsHeading} f20`} variant="heading2" />
        {InsightsDescription ?
          <Heading label={InsightsDescription} className={`${Styles.InsightsHeading} f16`} variant="heading2" />
          : null}
        {Date ?
          <div className={Styles.Date}>{moment(Date).format("DD-MM-YYYY")}</div>
          : null}
      </div>

    </>

  );
}

export default memo(EngagementInsightsCard);
