// InviteMembers.tsx
import React, { useState, useRef, useEffect } from 'react';
import { Row, Col } from 'react-bootstrap';
import { HiOutlineUserAdd } from 'react-icons/hi';
import Search from 'src/components/common/Search';
import globalStyles from 'src/global.module.scss';
import Styles from './styles.module.scss';
import RenderAvatar from '../common/RenderAvatar';
import { HiMiniXMark } from 'react-icons/hi2';

interface InviteMembersProps {
  allUsers?: any[];
  varient?: string;
  onSubmitCallback?: (selectedUsers: string[]) => void;
  oldSelectedUsers?: any[];
}

const InviteMembers: React.FC<InviteMembersProps> = ({ allUsers, varient, onSubmitCallback, oldSelectedUsers }) => {
  const [selectedForInviteUsers, setSelectedForInviteUsers] = useState<string[]>(oldSelectedUsers?.map((user) => user?._id) || []);
  const [selectedUsers, setSelectedUsers] = useState<any[]>(oldSelectedUsers || []);
  const [showInviteOption, setShowInviteOption] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleInviteSelect = (id: string) => {
    const index = selectedForInviteUsers.indexOf(id);
    if (index !== -1) {
      let removeUser = selectedForInviteUsers.filter((invite) => invite !== id);
      setSelectedForInviteUsers(removeUser);
      const removeUserFromList = selectedUsers.filter((user) => user?._id !== id);
      setSelectedUsers(removeUserFromList);
      return;
    }
    if (selectedUsers?.find((user) => user?._id === id)) return;
    const newUser = allUsers?.find((user) => user?._id === id);
    if (newUser) {
      setSelectedUsers([...selectedUsers, newUser]);
      setSelectedForInviteUsers([...selectedForInviteUsers, id]);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowInviteOption(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  const handleInvite = (data) => {
    setShowInviteOption(false);
    onSubmitCallback(selectedForInviteUsers);
    // Add logic for handling the invite
  };

  return (
    <>
      <div className={`cursor-pointer ${Styles.workspaceUserMain} ${Styles[varient]} `}>
        <div
          className={`${Styles.userAvatarMain} ${Styles.addPeopleMain} d-flex align-items-center justify-content-center`}
          onClick={() => setShowInviteOption(!showInviteOption)}
        >
          <HiOutlineUserAdd className={Styles.addPeopleIcon} />
        </div>
        <div
          ref={dropdownRef}
          className={`${globalStyles.cardboxshadowqa} ${Styles.userControlsDropdown} ${Styles.userAddDropdown} ${showInviteOption ? Styles.show : ''}`}
        >
          <Row className="py-3">
            <Col md={6}>
              <p className="c-primary f24">Invite</p>
            </Col>
            <Col md={6}>
              <Search placeholder="Search" icon={true} variant="search1" iconColor="secondary" />
            </Col>
          </Row>
          <div className={`${Styles.inviteUsersList} dflexCenter`}>
            {allUsers?.length ? (
              allUsers?.map((user, index) => {
                return (
                  <div
                    key={`user_${index}`}
                    className={Styles.inviteUserImgName}
                    onClick={() => handleInviteSelect(user?._id)}
                  >
                    <div
                      className={`${Styles.userAvatarMain} ${selectedForInviteUsers.includes(user?._id)
                        ? Styles.selectedUser
                        : ''
                        }`}
                    >
                      <img fetchPriority="high" decoding="async"loading="lazy" src={user.profilePicUrl} alt="user" />
                    </div>
                    <p className="text-center my-1 f14">{user?.firstName}</p>
                  </div>
                );
              })
            ) : (
              <h6 className="text-center w-100 py-5">No One To Select!</h6>
            )}
          </div>

          <div className={`dflexCenter justify-content-end py-2`}>
            <button onClick={handleInvite}>
              Invite
            </button>
          </div>
        </div>
      </div>
      <div>
        {selectedUsers?.length ? (
          <div className="dflexCenter gap-3 mt-3">
            {selectedUsers.map((user: any) => (
              <div
                key={user._id}
                className={`${Styles.selectedUser_avatarMain} dflexCenter gap-2`}
              >
                <RenderAvatar
                  image={user?.profilePicUrl}
                  name={`${user?.firstName} ${user?.lastName}`}
                  varaint="round"
                  size="x-small"
                />
                <p className="f16 text-center oneline-text">
                  {user?.firstName} {user?.lastName}
                </p>
                <span
                  onClick={() => {
                    const removeUserFromList = selectedUsers.filter((selUser) => selUser !== user);
                    setSelectedUsers(removeUserFromList);
                    const removeUserFromSelected = selectedForInviteUsers.filter((selUser) => selUser !== user._id);
                    setSelectedForInviteUsers(removeUserFromSelected);
                  }}
                  className="cursor-pointer"
                >
                  <HiMiniXMark />
                </span>
              </div>
            ))}
          </div>
        ) : (
          ""
        )}
      </div>
    </>
  );
};

export default InviteMembers;

