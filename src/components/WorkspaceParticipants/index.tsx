import React, { lazy, useEffect, useRef, useState } from "react";
import globalStyles from "src/global.module.scss";
import Styles from "./styles.module.scss";
const userIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/Workspace/yellowuser.jpg";
import { HiOutlineMicrophone, HiOutlineUserAdd } from "react-icons/hi";
import { Col, Dropdown, Row, Spinner } from "react-bootstrap";
import { useFireStore } from "src/hooks/useFirestore";
import Heading from 'src/components/common/Heading';
import Search from "src/components/common/Search";
import RadioBtn from "src/components/common/RadioBtn";
import Button from 'src/components/common/Button'
import { use100Ms } from "src/hooks/use100Ms";
import RemoteParticpant from "./RemoteParticipant";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { BsMicMuteFill } from "react-icons/bs";
import { LiaCrownSolid } from "react-icons/lia";
import WorkspaceStartRecordModal from "src/components/Workspace/Record/Modal";
import { useAuth } from "src/hooks/useAuth";
import { useWorkspace } from "src/hooks/form/useWorkspace";
const SkeletonLoading = lazy(() => import("../SkeletonLoading"));
import WorkspaceAvatarsLoader from "../SkeltonLoaders/WorkspaceUsersLoader";
import { CustomToggleProps } from "src/types/workspace";
import RenderAvatar from "../common/RenderAvatar";
import { RootState, useAppDispatch, useAppSelector } from "src/store";
import { useSearch } from "src/hooks/form/useSearch";
import { handleRemoveWorkspaceRoom } from "src/store/apps/workspace";
import { getUsers } from "src/store/apps/auth";
import { toast } from "react-toastify";
import { RxCross2 } from "react-icons/rx";
import cameraPermissionManager from "src/utils/cameraPermissionManager";
const userPlaceholder = "https://static.licdn.com/aero-v1/sc/h/9c8pery4andzj6ohjkjp54ma2";


const WorkspaceParticipants = () => {
  const [ShowCurrUserControls, setShowCurrUserControls] = useState(false);

  const [ShowInviteOption, setShowInviteOption] = useState(false);
  const { LocalPeer } = use100Ms();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const userList = useAppSelector((state) => state.auth.userList);
  const { permission, user, } = useAuth();

  const { inviteWorkspaceMember, changeMemberRole } = useWorkspace();
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const [allUsers, setAllUsers] = useState([]);
  const [Searchtext, setSearchtext] = useState("")
  const [TypesenseLoading, setTypesenseLoading] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const [showScreenShareWarning, setShowScreenShareWarning] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const {
    peers,
    isLocalVideoEnabled,
    isLocalAudioEnabled,
    toggleLocalAudio,
    toggleLocalVideo,
    removePeer,
    localAudioLevel,
    setScreenShareEnabled,
    amIScreenSharing,
    leaveRoom,
    toggleRecording,
    isRecordingOn,
  } = use100Ms(LocalPeer);
  const {
    fireStore,
    collection,
    query,
    where,
    updateDataInFireStore,
    getDataFromFireStore,
  } = useFireStore();
  const workspace_id = params.get("id");
  const dispatch = useAppDispatch();
  const screenShareWarningTimeoutRef = useRef(null);

  // Check camera permissions
  const checkCameraPermission = async () => {
    const hasPermission = await cameraPermissionManager.checkCameraPermission();
    setHasCameraPermission(hasPermission);
    return hasPermission;
  };

  // Handle screen share with camera permission check
  const handleScreenShare = async () => {
    const hasPermission = await checkCameraPermission();

    if (!hasPermission && !amIScreenSharing) {
      setShowScreenShareWarning(true);

      // Clear any existing timeout
      if (screenShareWarningTimeoutRef.current) {
        clearTimeout(screenShareWarningTimeoutRef.current);
      }

      // Hide warning after 5 seconds
      screenShareWarningTimeoutRef.current = setTimeout(() => {
        setShowScreenShareWarning(false);
      }, 5000);

      return;
    }

    // If permission is granted or stopping screen share
    setScreenShareEnabled(amIScreenSharing ? false : true);
  };

  // Turn on mic: if permission denied, show toast and request (opens browser popup), then toggle if granted
  const handleToggleLocalAudio = async () => {
    if (isLocalAudioEnabled) {
      toggleLocalAudio();
      return;
    }
    let hasPermission = await cameraPermissionManager.checkMicrophonePermission();
    if (!hasPermission) {
      toast.info("Microphone access is needed. Please allow it in the browser prompt.");
      hasPermission = await cameraPermissionManager.requestMicrophonePermission();
    }
    toggleLocalAudio();
  };

  // Turn on camera: if permission denied, show toast and request (opens browser popup), then toggle if granted
  const handleToggleLocalVideo = async () => {
    if (isLocalVideoEnabled) {
      toggleLocalVideo();
      return;
    }
    let hasPermission = await checkCameraPermission();
    if (!hasPermission) {
      toast.info("Camera access is needed. Please allow it in the browser prompt.");
      hasPermission = await cameraPermissionManager.requestCameraPermission();
      if (!hasPermission) {
        toast.error("Camera permission was denied. You can enable it in your browser settings.");
        return;
      }
      setHasCameraPermission(true);
    }
    toggleLocalVideo();
  };

  const handleLeaveWorkspace = () => {
    leaveRoom();
    dispatch(handleRemoveWorkspaceRoom());
    if (location?.pathname?.includes('workspacesfile')) {
      navigate("/campaign/workspace-list");
    }
  };
  const location = useLocation();

  const hideDropdownIcons = location.pathname === "/workspacesfile/webcams";

  const [SelectedForInviteUsers, setSelectedForInviteUsers] = useState([]);
  const [invitedUserRole, setInvitedUserRole] = useState("");
  const [firebaseWorkspaceDetail, setFirebaseWorkspaceDetail] = useState(null);
  const { searchInTypesense, store: { searchResult, status: searchStatus } } = useSearch();

  const ref = useRef(null);

  const handleInviteSelect = (id) => {
    const index = SelectedForInviteUsers.indexOf(id);
    if (index !== -1) {
      let removeUser = SelectedForInviteUsers.filter((invite) => invite !== id);
      setSelectedForInviteUsers(removeUser);
      return;
    }
    setSelectedForInviteUsers([...SelectedForInviteUsers, id]);
  };

  const [showStartRecordModal, setShowStartRecordModal] = useState(false);

  const startRecording = () => {
    if (!isRecordingOn) setShowStartRecordModal(true);
    else toggleRecording();
  };

  const getUsersNotPartipants = (usersList) => {
    const filteredUsers = usersList?.filter(
      (user) =>
        user.email !== "robi@stretegic.com" && !workspace?.workspacesession?.participants.some(
          (participant) => participant._id === user._id
        )
    );

    setAllUsers(filteredUsers);
  };

  const handleInvite = async () => {
    if (!invitedUserRole || SelectedForInviteUsers.length === 0) return;
    await inviteWorkspaceMember({
      id: workspace.workspacesession._id,
      data: { role: invitedUserRole, members: SelectedForInviteUsers },
    }).then(async () => {
      setShowInviteOption(false);
      const firebasePayload = {
        membersId: [
          ...firebaseWorkspaceDetail?.membersId,
          ...SelectedForInviteUsers,
        ],
        updatedAt: new Date().toISOString(),
      };
      await updateDataInFireStore(
        firebaseWorkspaceDetail?.id,
        firebasePayload,
        "chat"
      );
      setAllUsers((prevUsers) =>
        prevUsers.filter((user) => !SelectedForInviteUsers.includes(user._id))
      );

      setSelectedForInviteUsers([]);
    });
  };
  const getWorkspaceChatDetailFromFirebase = async () => {
    let workspaceChatQuery = query(
      collection(fireStore, `chat`),
      where("workspaceId", "==", workspace_id)
    );
    let workspaceChatInfo = await getDataFromFireStore(workspaceChatQuery);
    if (workspaceChatInfo?.length > 0) {
      setFirebaseWorkspaceDetail(workspaceChatInfo[0]);
    }
  };

  const handleChangeMemberRole = async (newRole: string, memberId: string) => {
    await changeMemberRole({ id: workspace?.workspacesession._id, newRole, memberId })
  }

  const CustomParticipantList = React.forwardRef(
    (
      { children, onClick }: CustomToggleProps,
      ref: React.Ref<HTMLAnchorElement>
    ) => (
      <div
        className="d-flex align-items-center justify-content-space-between
         c-primary cursor-pointer mb-0"
        onClick={(e: any) => {
          e.preventDefault();

          onClick(e);
        }}
      >
        <div className={`${Styles.plusFiveAvatars} cursor-pointer`}>
          <p>+{peers.slice(isMobile ? 1 : 5)?.length}</p>
        </div>
      </div>
    )
  );

  useEffect(() => {
    dispatch(getUsers({ page: 1, limit: 50 }))
    getWorkspaceChatDetailFromFirebase();
    checkCameraPermission();

    // Check if mobile screen
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      if (screenShareWarningTimeoutRef.current) {
        clearTimeout(screenShareWarningTimeoutRef.current);
      }
      window.removeEventListener('resize', checkMobile);
    };
  }, []);


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setShowInviteOption(false); setShowCurrUserControls(false)
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const CheckSearchedUsers = () => {
    if (!searchResult?.length) {
      setAllUsers([]);
      setTypesenseLoading(false);
      return;
    }
    const filteredUsers = searchResult
      .map(item => item.document)
      .filter(searchedUser =>
        searchedUser.email !== "robi@stretegic.com" && !workspace?.workspacesession?.participants.some(
          participant => participant._id === searchedUser._id
        )
      );
    setAllUsers(filteredUsers);
    setTypesenseLoading(false);
  };

  const handleChange = (e: any) => {
    const searchValue = e?.target?.value;
    setSearchtext(searchValue);
  }

  useEffect(() => {
    if (Searchtext?.length > 2) {
      const delay = setTimeout(async () => {
        setTypesenseLoading(true);
        const endPoint = '/user/user-profile/search';
        const body = {
          query: Searchtext,
          query_by: 'firstName,lastName',
          filtered_by: `businessId:${user?.businessId}`,
        };
        searchInTypesense({ endPoint, body });
      }, 1200);
      return () => clearTimeout(delay);
    } else {
      setTypesenseLoading(false);
      getUsersNotPartipants(userList);
    }
  }, [Searchtext]);

  useEffect(() => {
    if (!Searchtext?.length) return;
    CheckSearchedUsers();
  }, [searchResult]);

  useEffect(() => {
    if (ShowInviteOption && userList) {
      getUsersNotPartipants(userList);
    }
  }, [ShowInviteOption, userList]);

  useEffect(() => {
    if (userList) {
      getUsersNotPartipants(userList);
    }
  }, [userList]);
  return (
    <div className={`hideOnSmallScreen`}>
      <WorkspaceStartRecordModal
        show={showStartRecordModal}
        setShow={setShowStartRecordModal}
        handleClick={() => toggleRecording()}
      />
      {/* Screen Share Warning Banner */}
      {showScreenShareWarning && (
        <div className="camera_permission_warning">
          <div className="warning-content">
            <div className="warning-icon-wrapper">
              <svg className="warning-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="warning-message">
              <h3 className="warning-title">Browser Permission Needed</h3>
              <p className="warning-description">
                Please allow camera access in your browser to enable screen sharing
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="d-flex align-items-center justify-content-end position-relative">
        <div className={`${Styles.workspaceUsersList} dflexCenter`} ref={ref}>

          <section
            className="d-flex align-center align-items-center position-relative"
          >
            {peers?.map((peer, peerIndex) => {
              // On mobile, show only 1 participant, on desktop show up to 5
              const maxParticipants = isMobile ? 1 : 5;
              if (peerIndex > maxParticipants - 1) return;
              const userName = peer?.name || "";
              if (peer.isLocal) {
                return (
                  <div
                    key={`local-${peer.id}-${peerIndex}`}
                    className={`cursor-pointer ${Styles.workspaceUserMain} ${Styles.currentUserMain
                      } ${localAudioLevel > 10 ? Styles.workspaceSpeakingUser : ""
                      } ${!isLocalAudioEnabled ? Styles.workspaceMutedUser : ""}`}
                  >
                    <div
                      onClick={() =>
                        setShowCurrUserControls(!ShowCurrUserControls)
                      }
                    >
                      <div className={Styles.userAvatarMain}>
                        {JSON.parse(peer?.metadata?.replaceAll(`'`, `"`))?.profilePicUrl ? (
                          <>
                            <div className={`${Styles.inviteUserImgName} h-100 dflexCenter flex-column text-center`}
                              onMouseEnter={() => setHovered(true)}
                              onMouseLeave={() => setHovered(false)}
                            > <RenderAvatar
                                varaint="round"
                                size="small"
                                image={JSON.parse(peer?.metadata?.replaceAll(`'`, `"`)).profilePicUrl ?? ''}
                                name={`${peer?.name}`}
                                customClass="avatar-cover"
                              />
                              {/* show username when hover */}
                              {hovered && peers?.length > 1 && !isRecordingOn && (
                                <span className={`${Styles.UserNameOnTooltip}`}>
                                  {LocalPeer?.name}
                                </span>
                              )}
                            </div>
                          </>
                        ) : (
                          <div className={`${Styles.inviteUserImgName} h-100 dflexCenter flex-column text-center`}>
                            <RenderAvatar
                              name={`${user?.firstName} ${user?.lastName}`}
                              varaint="round"
                              size="x-small-2"
                              customClass="avatar-cover"
                            />
                          </div>
                        )}
                        {localAudioLevel > 10 ? (
                          <span className={Styles.microphoneIcon}>
                            <HiOutlineMicrophone />
                          </span>
                        ) : (
                          <span className={Styles.currentuUserIcon}>
                            <LiaCrownSolid />
                          </span>
                        )}
                        {!isLocalAudioEnabled ? (
                          <span className={Styles.muted_microphoneIcon}>
                            <BsMicMuteFill />
                          </span>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                    <div
                      className={`${globalStyles.cardboxshadowqa} ${Styles.userControlsDropdown
                        } 
                 ${ShowCurrUserControls ? Styles.show : ""}
            `}
                    >
                      <ul>
                        {
                          <>
                            <li className="c-primary">
                              {LocalPeer?.name}{" "}
                            </li>
                          </>
                        }

                        {!hideDropdownIcons &&
                          LocalPeer.roleName !== "listener" ? (
                          <>
                            <li onClick={handleToggleLocalAudio}>
                              {isLocalAudioEnabled
                                ? "Mute Microphone"
                                : "Unmute Microphone"}{" "}
                            </li>
                          </>
                        ) : (
                          ""
                        )}
                        {!hideDropdownIcons && (
                          <li onClick={handleToggleLocalVideo}>
                            {!isLocalVideoEnabled
                              ? "Turn on Camera"
                              : "Turn off Camera"}
                          </li>
                        )}
                        {!hideDropdownIcons &&
                          (LocalPeer?.roleName === "host" ||
                            LocalPeer?.roleName === "cohost" ||
                            LocalPeer?.roleName === "speaker" ||
                            LocalPeer?.roleName === "contributor"
                          ) ? (
                          <>
                            <li onClick={handleScreenShare} className={Styles.shareScreen}>
                              {amIScreenSharing
                                ? "Stop Sharing Screen"
                                : "Share Screen"}
                            </li>
                            <li onClick={() => startRecording()}>
                              {isRecordingOn ? "Stop Recording" : "Record"}
                            </li>
                          </>
                        ) : (
                          ""
                        )}
                        <li onClick={handleLeaveWorkspace}>Leave Space</li>
                      </ul>
                    </div>
                  </div>
                );
              }

              if (!peer.isLocal) {
                return (
                  <RemoteParticpant
                    key={`remote-${peer.id}-${peerIndex}`}
                    peer={peer}
                    peerIndex={peerIndex}
                    changeMemberRole={handleChangeMemberRole}
                  />
                );
              }
            })}


            {((isMobile && peers?.length > 1) || (!isMobile && peers?.length > 5)) && (
              <>
                <Dropdown className={`m-0`}>
                  <Dropdown.Toggle
                    as={CustomParticipantList}
                  />
                  <Dropdown.Menu
                    align={"end"}
                    onClick={(e) => { }}
                    className="shadow border border-0 rounded-5"
                  >
                    {peers.slice(isMobile ? 1 : 5).map((peer, peerIndex) => {
                      return (
                        <Dropdown.Item className={`oneline-text`} key={`peer-${peerIndex}`}>
                          {peer.name}
                        </Dropdown.Item>
                      );
                    })}
                  </Dropdown.Menu>
                </Dropdown>
              </>
            )}

            {peers?.length &&
              (LocalPeer.roleName === "host" ||
                LocalPeer.roleName === "cohost") ? (
              <div className={`cursor-pointer ${Styles.workspaceUserMain}`}>
                <div
                  className={`${Styles.userAvatarMain} ${Styles.addPeopleMain} d-flex align-items-center justify-content-center`}
                  onClick={() => {
                    if (!ShowInviteOption) {
                      setSelectedForInviteUsers([]);
                      setInvitedUserRole("");

                    }
                    setInvitedUserRole("");

                    setShowInviteOption(!ShowInviteOption);
                  }}
                >
                  <HiOutlineUserAdd className={Styles.addPeopleIcon} />
                </div>
                <div
                  className={`${globalStyles.cardboxshadowqa} ${Styles.userControlsDropdown
                    } ${Styles.userAddDropdown} 
                        ${ShowInviteOption ? Styles.show : ""}`}
                >
                  <Row className="py-3">
                    <Col md={6}>
                      <Heading label="Invite" variant="heading3" />
                    </Col>
                    <Col md={6}>
                      <Search
                        placeholder="Search"
                        icon={true}
                        variant="search1"
                        iconColor="secondary"
                        onChange={handleChange}
                      />
                    </Col>
                  </Row>
                  <div className={Styles.inviteUsersListMain}>

                    <div className={`${Styles.inviteUsersList} dflexCenter`}>
                      <SkeletonLoading
                        loader={<WorkspaceAvatarsLoader />}
                        loaded={status !== "pending"}
                      >
                        {TypesenseLoading ? (
                          <div className="text-center w-100 my-2">
                            <Spinner animation="border" className="text-center" />
                          </div>
                        ) : allUsers?.length ? (
                          allUsers?.map((user, index) => {
                            const containerStyle = {
                              border: SelectedForInviteUsers.includes(user?._id) ? '2px solid #233849' : ''
                            };
                            return (
                              <div
                                key={`user_${index}`}
                                className={`${Styles.inviteUserImgName} dflexCenter flex-column text-center`}
                                onClick={() => handleInviteSelect(user?._id)}
                              >
                                <RenderAvatar
                                  varaint="round" size="x-small"
                                  image={user.profilePicUrl ?? ''}
                                  name={`${user?.firstName} ${user?.lastName}`}
                                  containerStyle={containerStyle}
                                />
                                <p className={`${Styles.inviteUserName} text-center m-1`}>
                                  {user?.firstName + " " + user?.lastName}
                                </p>
                              </div>
                            );
                          })
                        ) : (
                          <h6 className="text-center w-100 py-5">
                            {Searchtext.length > 2 ? "No users found" : "Everyone is invited!"}
                          </h6>
                        )}
                      </SkeletonLoading>
                    </div>
                  </div>
                  <div className={`dflexCenter justify-content-between py-2`}>
                    <div
                      className={`${Styles.radioBoxWrapper} ${globalStyles.cardboxshadowqa} dflexCenter gap-3`}
                    >
                      <RadioBtn
                        onChange={(e) => setInvitedUserRole(e.target.value)}
                        type="radio"
                        value="speakers"
                        id="Speaker"
                        label="Speaker"
                        checked={invitedUserRole === "speakers"}

                      />
                      <RadioBtn
                        onChange={(e) => setInvitedUserRole(e.target.value)}
                        type="radio"
                        value="listeners"
                        id="Listener"
                        label="Listener"
                        checked={invitedUserRole === "listeners"}

                      />
                      <RadioBtn
                        onChange={(e) => setInvitedUserRole(e.target.value)}
                        type="radio"
                        value="contributors"
                        id="Contributor"
                        label="Contributor"
                        checked={invitedUserRole === "contributors"}
                      />
                    </div>
                    <Button
                      disable={
                        !SelectedForInviteUsers?.length || !invitedUserRole
                      }
                      label="Invite"
                      onClick={handleInvite}
                      size="smallBtn"
                    />
                  </div>
                </div>
              </div>
            ) : null}

          </section>
        </div>
      </div>
    </div>
  );
};

export default WorkspaceParticipants;
