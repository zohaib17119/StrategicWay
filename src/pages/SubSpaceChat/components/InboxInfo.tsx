import { Col } from "react-bootstrap";
import SearchView from "src/pages/Messages/components/SearchView";
import SubSpaceHeaderContent from "./SubSpaceHeaderContent";
import Styles from "../styles.module.scss";
import SkeletonLoading from "src/components/SkeletonLoading";
import SubSpacesHeaderLoader from "src/components/SkeltonLoaders/SubSpacesHeaderLoader";
import SubSpacesProfileLoader from "src/components/SkeltonLoaders/SubSpacesProfileLoader";
import { ISubSpaceChatList } from "src/types";

import Search from "src/components/common/Search";
import { ISubspaceParticipant } from "src/types/inboxChat";
import { IUser } from "src/types/auth";


interface IInboxInfoProps {
  subspaceInfo: ISubSpaceChatList;
  user: IUser;
  subspaceMembers: ISubspaceParticipant[],
  selectedOption: string;
  wsData: any;
  redirectToParentWS: () => void;
  toggleMembersAccordian: () => void;
  setSearcMemeber: (string) => void;
  handleSearchAction: (x, y) => void;
  onPressSearchMessage: (x, y) => void;
}

const InboxInfo = ({
  subspaceInfo,
  user,
  subspaceMembers,
  selectedOption,
  wsData,
  handleSearchAction,
  redirectToParentWS,
  toggleMembersAccordian,
  setSearcMemeber,
  onPressSearchMessage
}: IInboxInfoProps) => {

  const spName = subspaceInfo?.name || "";

  return (
    <>
      <SkeletonLoading
        loaded={user !== null || wsData !== null}
        loader={<SubSpacesHeaderLoader />}
      >
        <div className={Styles.subSpaceTopBar}>
          <span
            className={`${Styles.subSpaceGroupName} cursor-pointer`}>
            {spName} &nbsp;
          </span>
          <span className={Styles.newSubSpaceAdd} onClick={redirectToParentWS}>
            {wsData?.name || ""}
          </span>
        </div>
      </SkeletonLoading>
      <SkeletonLoading
        loaded={user !== null}
        loader={<SubSpacesProfileLoader />}
      >
        <Col md={4}>
          <SubSpaceHeaderContent
            spParticipants={subspaceMembers}
            toggleMembersAccordian={toggleMembersAccordian}
          />
        </Col>
      </SkeletonLoading>
      <Col md={8} lg={8}>

        {selectedOption == "message" ? (
          <SearchView
            onPressSearchMessage={onPressSearchMessage}
            onReplyPress={(selectedMessage) => handleSearchAction(selectedMessage, "reply")} endPoint="chat/search/workspace-messages" />
        ) : (
          <Search
            placeholder="Search"
            icon={true}
            variant="search1"
            iconColor="primary"
            onChange={(e) => setSearcMemeber(e.target.value)}
          />
        )}
      </Col>
    </>
  );
};

export default InboxInfo;
