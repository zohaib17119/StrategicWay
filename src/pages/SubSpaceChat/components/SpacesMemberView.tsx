import { Row } from 'react-bootstrap';
import Styles from '../styles.module.scss';
import { ISubspaceParticipant } from 'src/types/inboxChat';
import SpacesTeamMember from 'src/components/SpacesTeamMember';
import { FileStorage } from 'src/Services/FileStorage.service';

interface ISpaceMembersViewProps {
  spaceMembers: ISubspaceParticipant[];
  businessId: string;
  searcMemeberText: string;
}

const SpaceMembersView = ({
  spaceMembers,
  businessId,
  searcMemeberText,
}: ISpaceMembersViewProps) => {
  const searchedMembers = spaceMembers.filter((member) => {
    return member.name.toLowerCase().includes(searcMemeberText.toLowerCase());
  });

  return (
    <div
      id="containerElement"
      style={{
        maxHeight: '45vh',
        overflow: 'auto',
      }}
      className={Styles.containerElement}
    >
      {searchedMembers?.length
        ? searchedMembers?.map((member, index) => {
            return (
              <Row key={index}>
                <SpacesTeamMember
                  teamMemberName={member?.name}
                  businessId={businessId}
                  userId={member?._id}
                  teamMemberImg={FileStorage.userProfileGet(
                    businessId,
                    member?._id
                  )}
                  teamMemberRole={member?.participantType}
                />
              </Row>
            );
          })
        : null}
    </div>
  );
};

export default SpaceMembersView;
