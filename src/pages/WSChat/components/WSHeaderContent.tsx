
import Styles from "./styles.module.scss";
import { HiOutlineUserGroup } from "react-icons/hi2";
import SettingsDropdown from "src/components/SettingDropDown";
import RenderAvatar from "src/components/common/RenderAvatar";
import { IWsChatParticipants } from "src/types/workspace";
import { truncateText } from "src/utils/text";
import { domainConfig } from "src/hooks/useDomainConfig";
const WorkspaceDefaultImage = domainConfig.logos.workspace

interface IChatGroupUserProfileProps {
  wsImage: string;
  wsName: string;
  wsParticipants: IWsChatParticipants[];
  toggleMembersAccordian: () => void;
  onClick?: () => void;
  onClickUserProfile?: () => void;
  userImg?: string;
  username?: string;
  user_message?: string;
  handleNewSubSpace: () => void;
  time?: string;
  showAddTeamMember?: boolean;
  showDeleteSubSpaceMember?: boolean;
  showAddNewSubSpace?: boolean;
  click?: () => void;
  addTeamMemberClick?: () => void;
  removeSubspaceClick?: () => void;
}

const ChatGroupUserProfile = ({
  wsImage,
  wsName,
  wsParticipants,
  toggleMembersAccordian,
  handleNewSubSpace,
  showAddTeamMember,
  showDeleteSubSpaceMember,
  showAddNewSubSpace,
  click,
  addTeamMemberClick = () => { },
  removeSubspaceClick = () => { },
}: IChatGroupUserProfileProps) => {

const uniqueByKey = (arr, key) => {
  const unique = [];
  const seen = new Set();

  for (const item of arr) {
    const value = item[key];
    if (!seen.has(value)) {
      seen.add(value);
      unique.push(item);
    }
  }

  return unique;
};

  const wsParticipantsCount = wsParticipants ? uniqueByKey(wsParticipants,"_id")?.length : 0;


  return (
    <>
      <div className={Styles.WSChatUserProfileMainWrapper} >
        <div className={Styles.WSChatUserInfoWrapper}>
          <RenderAvatar
            image={wsImage ? wsImage : WorkspaceDefaultImage}
            name={wsName}
            varaint="round"
            size="small"
            customClass="chatAvatarResp"
          />
          <div className={Styles.WSChatUserInfo}>
            <div className={Styles.WSChatUserName}>{wsName}</div>
            <div className={Styles.WSChatMemberMain} onClick={toggleMembersAccordian} >
              <div> <HiOutlineUserGroup className="cursor-pointer" /></div>
              <div>{wsParticipantsCount} Members</div>
            </div>
          </div>
          <div>
            <SettingsDropdown
              showTeamMember={true}
              click={handleNewSubSpace}
              teamMemberClick={toggleMembersAccordian}
              showAddTeamMember={showAddTeamMember}
              addTeamMemberClick={addTeamMemberClick}
              showDeleteSubSpaceMember={showDeleteSubSpaceMember}
              showAddNewSubSpace={showAddNewSubSpace}
              removeSubspaceClick={removeSubspaceClick}
            />
          </div>
        </div>
      </div >
    </>
  );

};

export default ChatGroupUserProfile;
