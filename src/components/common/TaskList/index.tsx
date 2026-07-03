import Styles from "./styles.module.scss";
import { dateFormatShort } from "src/utils/date";
import RenderAvatar from "../RenderAvatar";
import { capitalizeUppercaseSentence } from "src/utils/text";
import { useNavigate } from "react-router-dom";

const TaskList = (props: any) => {
  const navigate = useNavigate()
  return (
    <>
      <div className={Styles.TaskListMainWrapper} onClick={() => navigate(`/tasks?id=${props.id}&preview=true`)}>
        <div>
          <div className={Styles.TaskName}>{capitalizeUppercaseSentence(props.taskName)}</div>
          <div className={Styles.TaskDueDate}>Due {dateFormatShort(props.taskDueDate)}</div>
        </div>
        <div>
          <div
            className={Styles.TaskProgress}
            style={
              props.taskProgress === 0 ? { color: "#707070" }
                : props.taskProgress === 25 ? { color: "var(--red)" }
                  : props.taskProgress === 50 ? { color: "var(--secondary)" }
                    : props.taskProgress === 75 ? { color: "var(--dark-primary)" }
                      : props.taskProgress === 75 ? { color: "var(--primary)" }
                        : null}
          >
            {props.taskProgress}%
          </div>
          <div>
            {props?.taskAssignee ? (
              <RenderAvatar
                image={props?.taskAssignee?.profilePicUrl}
                name={props?.taskAssignee?.firstName}
                size="xx-small"
                varaint="round"
              />
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
};

export default TaskList;
