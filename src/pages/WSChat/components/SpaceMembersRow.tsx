import { Col } from "react-bootstrap";
import Styles from "../styles.module.scss";
import SpacesTeamMember from "./SpaceMemberSingleRow";

interface ISubSpaceTeamMembersProps {
  memberId: string
  memberName: string
  memberBusinessId: string
  memberRole: string
}

const SubSpaceTeamMembers = ({
  memberName,
  memberId,
  memberBusinessId,
  memberRole,
}: ISubSpaceTeamMembersProps) => {

  return (
    <SpacesTeamMember
      memberName={memberName}
      memberId={memberId}
      businessId={memberBusinessId}
      teamMemberRole={memberRole}
    />
  );
};

export default SubSpaceTeamMembers;
