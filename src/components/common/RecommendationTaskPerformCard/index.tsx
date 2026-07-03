import { memo } from "react";
import Heading from "../Heading";
import Styles from "./styles.module.scss";
import { capitalizeUppercaseSentence } from "src/utils/text";

interface RecommendationTaskPerformCardProps {
  TaskName?: string,
  Status?: string,
}

function RecommendationTaskPerformCard({ Status, TaskName }: RecommendationTaskPerformCardProps,) {
  return (
    <div className={`${Styles.TaskMainWrapper} `}>
      <Heading label={Status} className={Styles.StatusHeading} variant="heading6" />
      <div className={Styles.TaskDetailMainWrapper}>
        <div className={Styles.TaskDetailMain}>
          <div className={Styles.TaskName}>{capitalizeUppercaseSentence(TaskName)}</div>
        </div>
      </div>
    </div>
  );
}

export default memo(RecommendationTaskPerformCard);
