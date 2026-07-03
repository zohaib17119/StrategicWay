import Styles from "./styles.module.scss";

import Button from "../common/Button";
import { HiOutlineUserRemove } from "react-icons/hi";
import { SiAdblock } from "react-icons/si";
import RenderAvatar from "../common/RenderAvatar";
import { useAuth } from "src/hooks/useAuth";

interface IResourceSingleTeamMember {
  _id?: string;
  userImg?: string;
  username?: string;
  time?: string;
  role?: string;
  createdBy?:any;
}

const ResourceSingleTeamMember = ({ createdBy, userImg, username, time, role, }: IResourceSingleTeamMember) => {
    const { user } = useAuth();
  return (
    <div className={`RecentSearchMain ${Styles.RecentSearchMain}`}>
      <div className={Styles.flex}>
        <div>
          <RenderAvatar
          image={userImg}
          name={username}
          varaint="round"
          size="small"
        />
        </div>
        <span className={Styles.username}>
          <span>{username}</span>
        </span>
      </div>
      <div className={`d-flex align-items-center ${Styles.userBtns}`}>
      {role === "USER" && createdBy?._id == user?._id && (
          <>
            <Button
              label="Block"
              size="smallBtn"
              variant="outlined"
              icon={<SiAdblock />}
              iconLocation="before"
            />
            <Button
              label="Remove"
              size="smallBtn"
              variant="outlined"
              icon={<HiOutlineUserRemove />}
              iconLocation="before"
            />
          </>
        )
        }
        <span
          className={`${Styles.time} ${time === "online" ? Styles.online : ""}`}
        >
          {role}
        </span>
      </div>
    </div>
  );
};

export default ResourceSingleTeamMember;
