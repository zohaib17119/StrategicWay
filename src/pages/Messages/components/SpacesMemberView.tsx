import { Row } from "react-bootstrap";
import _ from 'lodash';
import SubSpaceTeamMembers from "src/components/SubSpaceTeamMembers";
import Styles from "../styles.module.scss";

interface ISpaceMembersViewProps {
  spaceInfo: any;
  chatInfo: string;
  searcMemeber?: string;
  onSpaceMemberRemove: any;
}

const SpaceMembersView = ({
  spaceInfo,
  chatInfo,
  searcMemeber,
  onSpaceMemberRemove,
}: ISpaceMembersViewProps) => {

  const uniqueSpaceMembers: any[] =
    spaceInfo !== null ? _.uniqBy(spaceInfo?.membersId, "_id") : [];

  // Filter members
  const filteredMembers = searcMemeber ? uniqueSpaceMembers.filter((member) => {
      const fullName = `${member?.first_name || member?.firstName || ""} ${
        member?.last_name || member?.lastName || ""
      }`.toLowerCase();
      return fullName.includes(searcMemeber.toLowerCase());
    })
  : uniqueSpaceMembers;

  return (
    <div
      id="containerElement"
      style={{
        overflow: "auto",
      }}
      className={Styles.containerElement}
    >
      {spaceInfo !== null ? (
        <>
          {filteredMembers?.length ? (
            filteredMembers.map((member, index) => {
              if (
                spaceInfo?.admins?.filter((admin) => admin === member?._id)
                  ?.length > 0
              )
                return (
                  <Row key={index}>
                    <SubSpaceTeamMembers
                    />
                  </Row>
                );
              return (
                <Row key={index}>
                  <SubSpaceTeamMembers
                  />
                </Row>
              );
            })
          ) : (
            <div>No members found.</div>
          )}
        </>
      ) : null}
    </div>
  );
};

export default SpaceMembersView;
