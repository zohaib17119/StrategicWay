import { Row } from 'react-bootstrap';
import SubSpaceTeamMembers from './SpaceMembersRow';
import Styles from './styles.module.scss';
import { IWsChatParticipants } from 'src/types/workspace';
import { useAppSelector } from 'src/store';
import { useAuth } from 'src/hooks/useAuth';
import { mergeWorkSpaceParticipants } from 'src/helper/helpers';

interface ISpaceMembersViewProps {
  wsParticipants: IWsChatParticipants[];
  searchMemeber?: string;
}

const SpaceMembersView = ({ searchMemeber, wsParticipants, }: ISpaceMembersViewProps) => {
  const { user } = useAuth()
  const currentBusinessId = user?.businessId

  const filteredMembers = wsParticipants?.filter((member) => {
    const name = `${member?.name || ""}`?.toLowerCase();
    return name.includes(searchMemeber?.toLowerCase());
  })


  const mergedMembers = mergeWorkSpaceParticipants(filteredMembers);
  return (
    <>
      <div className={Styles.TeamMemberHeading}>Team Members</div>
      <div className={Styles.WSMemberListMainWrapper}>
        {mergedMembers?.map((wsParticipant, index) => {
          return (
            <SubSpaceTeamMembers
              memberName={wsParticipant?.name}
              memberId={wsParticipant?._id}
              memberBusinessId={currentBusinessId}
              memberRole={wsParticipant?.participantType}
            />
          );
        })}
      </div>
    </>

  );
};

export default SpaceMembersView;
