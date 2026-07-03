import { Col, Row } from "react-bootstrap";
import SearchView from "../components/SearchView";
import WSHeaderContent from "./WSHeaderContent";
import SubspacesView from "./SubspacesView";
import Styles from "./styles.module.scss";
import Search from "src/components/common/Search";
import SkeletonLoading from "src/components/SkeletonLoading";
import SubSpacesHeaderLoader from "src/components/SkeltonLoaders/SubSpacesHeaderLoader";
import SubSpacesProfileLoader from "src/components/SkeltonLoaders/SubSpacesProfileLoader";
import { IWsChatParticipants } from "src/types/workspace";
import { useEffect } from "react";
import { ISubSpaceChatList } from "src/types";

interface IInboxInfoProps {
  isWsDatafetching: string;
  wsParticipants: IWsChatParticipants[];
  wsName: string;
  WsPhotoUri: string;
  toggleMembersAccordian: () => void;
  info: any;
  user: any;
  isGroupAdmin: boolean;
  handleNewSubSpace: () => void;
  handleAddTeamMemberClick: () => void;
  onPressSearchMessage: () => void;
  handleRemoveSubspace: Function;
  handleSearchAction: Function;
  workspaceMembers: string[];
  workspaceImg: string;
  selectedOption?: string;
  searchMemeber?: Function;
  subSpaces: ISubSpaceChatList[];
  handleRedirectToSubSpace: Function;
}

const InboxInfo = ({
  handleNewSubSpace,
  handleSearchAction,
  searchMemeber,
  selectedOption,
  isWsDatafetching,
  wsParticipants,
  wsName,
  WsPhotoUri,
  toggleMembersAccordian,
  subSpaces,
  handleRedirectToSubSpace,
  onPressSearchMessage

}: IInboxInfoProps) => {

  return (
    <>
      <SkeletonLoading
        loaded={isWsDatafetching == 'pending' ? false : true}
        loader={<SubSpacesHeaderLoader />}
      >
        <div className={`${Styles.SubspaceHeaderMainWrapper} d-flex justify-content-between`}>
          <div className={Styles.SubspaceName}
          >{wsName || ''}</div>
          <div className="d-flex" >
          <SubspacesView
            subSpaces={subSpaces}
            handleRedirectToSubSpace={handleRedirectToSubSpace}
            />
          <div className={`${Styles.NewSubspaceButton} ms-2`} onClick={handleNewSubSpace}>+ New Subspace</div>
            </div>
        </div>
      </SkeletonLoading>
      <div className={`d-flex align-items-center ${Styles.ChatWrapperHead}`} style={{ borderBottom: "2px solid #DBDBDB" }}>
        <SkeletonLoading
          loaded={isWsDatafetching == 'pending' ? false : true}
          loader={<SubSpacesProfileLoader />} >
          <WSHeaderContent
            wsImage={WsPhotoUri}
            wsName={wsName}
            wsParticipants={wsParticipants}
            toggleMembersAccordian={toggleMembersAccordian}
            showAddNewSubSpace={true}
            handleNewSubSpace={handleNewSubSpace}
          />
        </SkeletonLoading>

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
            onChange={(e) => searchMemeber(e.target.value)}
          />
        )}
      </div>
    </>
  );
};

export default InboxInfo;
