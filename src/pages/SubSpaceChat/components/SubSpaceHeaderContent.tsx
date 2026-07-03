import Styles from '../styles.module.scss';
import { HiOutlineUserGroup } from 'react-icons/hi2';
import { ISubspaceParticipant } from 'src/types/inboxChat';

interface IChatGroupUserProfileProps {
  spParticipants: ISubspaceParticipant[];
  toggleMembersAccordian: () => void;
}

const SubSpaceHeaderContent = ({
  spParticipants,
  toggleMembersAccordian,
}: IChatGroupUserProfileProps) => {
  const spParticipantsCount = spParticipants ? spParticipants?.length : 0;

  return (
    <>
      <div className={Styles.WSChatUserProfileMainWrapper}>
        <div className={Styles.WSChatUserInfoWrapper}>
          <div className={Styles.WSChatUserInfo}>
            <div
              className={Styles.WSChatMemberMain}
              onClick={toggleMembersAccordian}
            >
              <div className='mt-md-1 c-primary d-flex align-items-center g-3'>
                <HiOutlineUserGroup className="cursor-pointer me-1" />
                {spParticipantsCount} Members
              </div>
            </div>
          </div>
          <div></div>
        </div>
      </div>
    </>
  );
};

export default SubSpaceHeaderContent;
