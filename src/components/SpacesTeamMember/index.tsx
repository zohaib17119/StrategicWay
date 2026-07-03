
import { SlOptionsVertical } from "react-icons/sl";
import { Dropdown, DropdownButton } from "react-bootstrap";
import Styles from "./styles.module.scss";
import { UserPresenceStatus } from "../Presence";
import { usePresence } from "src/hooks/usePresence";
import RenderAvatar from "../common/RenderAvatar";

interface ISpacesTeamMember {
  teamMemberImg?: string;
  teamMemberName?: string;
  teamMemberRole?: string;
  groupMembersType?: string;
  userId?: string;
  businessId?: string;
  onRemovePress?: Function;
}

const SpacesTeamMember = ({
  teamMemberImg,
  teamMemberName,
  teamMemberRole,
  groupMembersType,
  userId,
  businessId,
  onRemovePress,
}: ISpacesTeamMember) => {
  const {isUserOnline} = usePresence()
  const isOnline= isUserOnline(userId, businessId);
  const presenceStatus = isOnline ? "online" : "offline";
  
  return (
    <div className={`RecentSearchMain ${Styles.RecentSearchMain}`}>
      <div className={Styles.flex}>
        <span className={Styles.subSpaceUserPresenceIndicator}>
        <UserPresenceStatus userId={userId} businessId={businessId} />
        </span>
        <div className={Styles.userImg45}>
          {/* <img fetchPriority="high" decoding="async"loading="lazy" src={teamMemberImg} alt="user" className={Styles.imgFull} /> */}
          <RenderAvatar
            image={teamMemberImg}
            name={`${teamMemberName}`}
            varaint="round"
            size="m-small"
          />
        </div>
        <span className={Styles.username}>
          <span>{teamMemberName}</span>
          <br/>
          <span className="c-primary" >{presenceStatus}</span>
        </span>
      </div>
      <div>
        <span
          className={`${Styles.time} ${Styles.online} `}
        >
          {teamMemberRole}
        </span>
        {teamMemberRole !== "Admin" && groupMembersType !== "workspace" && (
          <ActionDropdown removeClick={onRemovePress} />
        )}
      </div>
    </div>
  );
};

export default SpacesTeamMember;

const ActionDropdown = (props) => {
  return (
    <DropdownButton
      className={Styles.Dropdown}
      id="dropdown-button-drop-start"
      drop="start"
      title={<SlOptionsVertical className="cursor-pointer" />}
    >
      <Dropdown.Item eventKey="1" onClick={props.removeClick}>Remove</Dropdown.Item>
    </DropdownButton>
  );
};
