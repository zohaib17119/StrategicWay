import { memo } from "react";
import Heading from "../Heading";
import Styles from "./styles.module.scss";

interface SelectedRecommendationProps {
  _id: string,
  name: string,
  description: string,
  skills: string[],
  index?: any
}
interface EngagementInsightsCardProps {
  CareerRecommendationHeading?: string,
  Label?: string,
  Description?: string
  selectedRecommendation?: SelectedRecommendationProps
  setSelectedRecommendation?: any
  el?: SelectedRecommendationProps,
  index?: any

}

function CareerPathRecommendationCard({ index, Label, CareerRecommendationHeading, Description, selectedRecommendation, setSelectedRecommendation, el }: EngagementInsightsCardProps) {

  return (
    <>
      <div
        className={`${Styles.CareerCardMain} ${selectedRecommendation?._id === el?._id ? Styles.Active : null}`}
        onClick={() => selectedRecommendation?._id === el?._id ? setSelectedRecommendation({
          _id: null,
          title: null,
          description: null,
          skills: [],
          level: [],
          name: null,
          index: null,
        }) : setSelectedRecommendation(el)}>
        <Heading label={`BASED ON YOUR SKILLS: ${Label}`} className={Styles.SkillsHeading} variant="heading6" />
        <Heading label={CareerRecommendationHeading} className={`${Styles.RecommendationHeading}`} variant="heading2" />
        <div className={Styles.RecommendationDescription}>{Description}</div>
      </div>

    </>

  );
}

export default memo(CareerPathRecommendationCard);
