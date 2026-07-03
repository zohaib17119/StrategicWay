import { Col } from "react-bootstrap";
import SpacesTeamMember from "../SpacesTeamMember";
import Styles from "./styles.module.scss";

interface ISubSpaceTeamMembersProps{
  memberId?: string
  memberName?: string
  memberBusinessId?: string
  memberRole?: string
}

const SubSpaceTeamMembers = ({
  memberName,
  memberId,
  memberBusinessId,
  memberRole,
}: ISubSpaceTeamMembersProps) => {

  return (
    <Col className={Styles.RecentSearches}>
      <SpacesTeamMember
        teamMemberImg={memberName}
        userId={memberId}
        businessId={memberBusinessId}
        teamMemberRole={memberRole}
      />
    </Col>
  );
};

export default SubSpaceTeamMembers;
