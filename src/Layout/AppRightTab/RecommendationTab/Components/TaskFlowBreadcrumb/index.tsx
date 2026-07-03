import { FiCheck } from "react-icons/fi";
import { IoMdRefresh } from "react-icons/io";
import { IoAlertCircle } from "react-icons/io5";
import Styles from "./styles.module.scss";

export type StepStatus = "COMPLETE" | "IN PROGRESS" | "PENDING";

export interface TaskFlowStep {
  status: StepStatus;
  text: string;
}

interface TaskFlowBreadcrumbProps {
  steps: TaskFlowStep[];
  title?: string;
}

const TaskFlowBreadcrumb = ({ steps, title = "Take action progress" }: TaskFlowBreadcrumbProps) => {
  if (!steps?.length) return null;

  return (
    <div className={Styles.wrapper}>
      <div className={Styles.sectionTitle}>{title}</div>
      <div className={Styles.timeline}>
        <div className={Styles.line} aria-hidden />
        {steps.map((step, index) => (
          <div key={index} className={Styles.step}>
            <div className={Styles.stepLeft}>
              <div
                className={`${Styles.iconWrap} ${
                  step.status === "COMPLETE"
                    ? Styles.iconComplete
                    : step.status === "IN PROGRESS"
                      ? Styles.iconInProgress
                      : Styles.iconPending
                }`}
                aria-hidden
              >
                {step.status === "COMPLETE" && <FiCheck />}
                {step.status === "IN PROGRESS" && (
                  <IoMdRefresh className={Styles.spinner} />
                )}
                {step.status === "PENDING" && <IoAlertCircle />}
              </div>
            </div>
            <div className={Styles.card}>
              <div
                className={`${Styles.statusLabel} ${
                  step.status === "COMPLETE"
                    ? Styles.statusComplete
                    : step.status === "IN PROGRESS"
                      ? Styles.statusInProgress
                      : Styles.statusPending
                }`}
              >
                {step.status}
              </div>
              <p className={Styles.cardText}>{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskFlowBreadcrumb;
