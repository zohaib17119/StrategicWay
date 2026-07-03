import Styles from "./styles.module.scss";
import { usePresence } from "src/hooks/usePresence";
import { UserPresenceStatus } from "src/components/Presence";
import RenderAvatar from "src/components/common/RenderAvatar";
import { FileStorage } from "src/Services/FileStorage.service";

interface ISpacesTeamMember {
  memberName,
  memberId: string;
  businessId: string;
  teamMemberRole: string;
}

const SpacesTeamMember = ({
  memberName,
  memberId,
  businessId,
  teamMemberRole,

}: ISpacesTeamMember) => {
  const { isUserOnline } = usePresence()
  const isOnline = isUserOnline(memberId, businessId);
  const presenceStatus = isOnline ? "online" : "offline";
  return (
    <div className={Styles.MemberCardMainWrapper}>
      <div className='position-relative'>
        <RenderAvatar
          image={FileStorage.userProfileGet(businessId, memberId)}
          name={memberName}
          varaint="round"
          size="m-small"
          customClass="chatAvatarResp"
        />
        {memberId && businessId && (
          <span className={Styles.teamMemberStatus}>
            <UserPresenceStatus userId={memberId} businessId={businessId} fetchFromReduxOnly={true} showOfflineSymbol={true} />
          </span>
        )}
      </div>
      <div className={Styles.MemberInfoMainWrapper}>
        <div className={Styles.MemberName}>{memberName}</div>
        <div className={Styles.MemberStatus}>{presenceStatus}</div>
      </div>
      <div className={`${Styles.MemeberRole} noWrap`}>{teamMemberRole}</div>
    </div>
  );
};

export default SpacesTeamMember;
