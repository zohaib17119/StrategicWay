import Styles from "./styles.module.scss";
import { useNavigate } from "react-router-dom";
import RenderAvatar from "../RenderAvatar";
import Button from 'src/components/common/Button'

function FriendSuggestion(props: any) {
  const navigate = useNavigate()

  return (
    <div className={Styles.FriendSuggestion}>
      <div onClick={() => { navigate(`/community/profile/${props.userId}`) }}>
        <RenderAvatar
          image={props.userImg}
          name={props.userName}
          varaint="round"
          size="small"
        />
      </div>
      <div className={Styles.userDetails}>
        <h4 onClick={() => {
          navigate(`/community/profile/${props.userId}`)
        }}> {props.userName} </h4>
        {props.courcesCount && (
          <p>
            <span> {props.courcesCount} Courses </span>
            {props.videosCount && <span> {props.videosCount} Videos </span>}
          </p>
        )}
        <Button
          label="Follow"
          size="smallBtn"
          variant="followBtn"
          onClick={props.handleClick}
        />
      </div>
    </div>
  );
}

export default FriendSuggestion;
