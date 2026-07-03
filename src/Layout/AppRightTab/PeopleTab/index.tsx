import { memo } from "react";
import { Col, Row } from "react-bootstrap";
import WorkspaceUserCard from "src/components/common/WorkspaceUserCard";
import { HMSPeer } from "@100mslive/react-sdk";
import { handleParticipants } from "src/business/Workspace";
import Styles from "./styles.module.scss";

import Heading from 'src/components/common/Heading';

interface HMSWithIsPinned extends HMSPeer {
  isPinned?: boolean;
}

interface IPeopleTabProps {
  arrangedPeers: { rolename: string; participants: HMSWithIsPinned[] }[];
  setArrangedPeers: (peers: any) => void;
  peers: HMSPeer[];
  changeMemberRole?: (newRole: string, memberId: string) => void;
}

const PeopleTab = ({ arrangedPeers, setArrangedPeers, peers, changeMemberRole }: IPeopleTabProps) => {
  const togglePinUser = (peerId: string, isPinned: boolean) => {
    let allPeers = handleParticipants(arrangedPeers, peerId, peers, isPinned);
    setArrangedPeers(allPeers);
  };

  return (
    <div className={Styles.peopleTabContainer}>
      <div className={`scrollbar-none overflow-y-auto ${Styles.peopleTabContent}`}>
        {arrangedPeers?.map((peer: { rolename: string; participants: HMSWithIsPinned[] }, index) => {
          return (
            <Row key={index} className="p-0 m-0">
              <Heading label={peer.rolename} variant="heading4" className="my-2" />
              <div className={Styles.peopleTabCardWrap}>
                {peer?.participants?.map((participant) => {
                  const participantMetadata = participant?.metadata ? JSON.parse(participant?.metadata?.replaceAll(`'`, `"`)) : {};
                  const profilePicUrl = participantMetadata?.profilePicUrl;
                  return (
                    <Col sm={6} md={6} className={`mb-2 ${Styles.peopleTabCard}`} key={participant.id}>
                      <WorkspaceUserCard
                        image={profilePicUrl ? profilePicUrl : null}
                        name={participant.name}
                        _id={participant.id}
                        role={participant.roleName}
                        isPinned={participant.isPinned}
                        togglePinUser={togglePinUser}
                        peer={participant}
                        changeMemberRole={changeMemberRole}
                      />
                    </Col>
                  );
                })}
              </div>
            </Row>
          );
        })}
      </div>
    </div>
  );
};

export default memo(PeopleTab);

