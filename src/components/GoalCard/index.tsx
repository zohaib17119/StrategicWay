import Styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
import ProgressBarQa from "src/components/common/ProgressBarQa";
import { useAuth } from "src/hooks/useAuth";
import { Trimmer } from "src/utils/trimmer";
import moment from "moment";

function GoalCard(props: any) {

  const navigate = useNavigate();
  const { permission, user } = useAuth();



  const handleSelectGoal = (e: any) => {
    if (props.readOnly) return;
    e.stopPropagation();
    if (e.target.checked) {
      props.setSelectedGoal({ id: e.target.value, title: e.target.name, status: e.target.dataset.status, percentage: e.target.dataset.percentage })
    } else {
      props.setSelectedGoal(null)
    }
  }

  return (
    <div
      className={`${Styles.surveyCard} ${props.status === "BLOCKED" ? Styles.Blocked_card : props.readOnly ? '' : 'cursor-pointer'}`}
      onClick={!props.readOnly && props.status !== "BLOCKED" ? (e: any) => {
        if (e.target.type !== "checkbox") navigate(`/goaldetails?id=${props.elem_id}`);
      } : undefined}
    >
      <div className={Styles.surveyBox}>
        <div className={Styles.contentLeft} >
          <h3 className={`${Styles.catt}  ${props.goalType === "EMPLOYEE" ? 'c-secondary' : 'c-primary'}`}>{!props.goalType ? "GOAL" : props.goalType === "EMPLOYEE" ? "PERSONAL GOAL" : "COMPANY GOAL"}</h3>
          <h4 className={`${Styles.title} `}>{Trimmer(props.survey_title, 45)}</h4>
          <p className=""> {Trimmer(props.survey_description, 140)} </p>
        </div>
        <div className={Styles.contentRight}>
          <h5 className="text-end"> {props?.survey_perc?.toFixed(2)}%
            <p className={`${Styles.status}`}> {props.survey_status} </p>
          </h5>
          {props.status === "BLOCKED" ? null : <p className={`mt-1 ${Styles.dueDate}`} >
            Due {moment(props.DueDate)?.format("MMM D, YYYY")} </p>}
          <div className="mt-1 c-secondary">
            {props.status === "BLOCKED" ? "BLOCKED" : null}
          </div>
        </div>
        {!props.readOnly ? (
          !permission['tasksAdmin'] ?
            props.goalType && props.goalType === "EMPLOYEE" &&
            <input type="checkbox" disabled={props.selectedGoal && props.selectedGoal.id !== props.elem_id} data-percentage={props.survey_perc} data-status={props.status} name={props.survey_title} value={props.elem_id} className={Styles.check} onChange={handleSelectGoal} />
            :
            <input type="checkbox" disabled={props.selectedGoal && props.selectedGoal.id !== props.elem_id} data-percentage={props.survey_perc} data-status={props.status} name={props.survey_title} value={props.elem_id}
              className={Styles.check} onChange={handleSelectGoal} />
        ) : null}
      </div>

      <div className="my-1">
        <ProgressBarQa
          progress={Number(props?.survey_perc)}
          defaultColor={props?.status === "BLOCKED" ? 'danger' : ''}
        />
      </div>
    </div>
  );
}

export default GoalCard;
