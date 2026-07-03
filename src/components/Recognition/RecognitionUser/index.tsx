/* eslint-disable @typescript-eslint/no-explicit-any */
import Styles from "./styles.module.scss";
import global from "src/global.module.scss";
import { useNavigate } from "react-router-dom";

function RecognitionUser(props: any) {
  const navigate = useNavigate();
  return (
    <div
      className={`recognitionUserMain ${Styles.recognitionUserMain}`}
      onClick={() => { navigate(`/community/profile/${props.id}`) }}
    >
      <div className={Styles.flex}>
        <div className={Styles.userImg45}>
          <img fetchPriority="high" decoding="async"loading="lazy" src={props.userImg} alt="user" className={Styles.imgFull} />
        </div>
        <span className={Styles.username}>
          <span>{props.username}</span>
          {props.user_message ? (
            <span className={`d-block ${global.cGray}`}>
              {" "}
              {props.user_message}{" "}
            </span>
          ) : (
            ""
          )}
        </span>
      </div>
      <span
        className={`${Styles.time} ${props.time === "online" ? Styles.online : ""
          } `}
      >
        {props.time === "online" ? "" : props.time}
      </span>
    </div>
  );
}

export default RecognitionUser;
