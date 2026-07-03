import { AiOutlineFileText, AiOutlineQuestionCircle, AiOutlineSetting, } from "react-icons/ai";
import { RiWallet3Line } from "react-icons/ri";
import RobiIcon from "src/assets/RobiIcon.png";
import { BiCheckShield } from "react-icons/bi";

import IconButton from "src/components/common/IconButton";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { Link, useNavigate } from "react-router-dom";
import Styles from "./styles.module.scss";
import RenderAvatar from "../common/RenderAvatar";
import { FiLock } from "react-icons/fi";
import { useAuth } from "src/hooks/useAuth";
import { use100Ms } from "src/hooks/use100Ms";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import { useDispatch } from "react-redux";
import { handleEmptyWorkspace, handleRemoveWorkspaceRoom } from "src/store/apps/workspace";
import Button from "../common/Button";

function ProfileBox({ show = false, toggleProfileBox, ...props }: {
  show: boolean;
  toggleProfileBox: () => void;
  props?: any;
  userImg: string;
  brandProgress: string;
}) {
  const navigate = useNavigate();
  const { permission, user, logoutStatus, handleLogout } = useAuth();
  const { isConnected, leaveRoom } = use100Ms()
  const dispatch = useDispatch<AppDispatch>();
  const workspaces = useAppSelector((state: RootState) => state.Workspace.workspace) as any;

  const profileLinks = [
    {
      id: "settings",
      icon: <AiOutlineSetting />,
      link: "/setting",
      title: "Settings",
      modifier: "settings",
    },
    {
      id: "myrobi",
      icon: <img fetchPriority="high" decoding="async"className={`${Styles.myRobiIcon}`} src={RobiIcon} alt="" id="logo" />,
      link: "/my-robi",
      title: "My Robi",
      modifier: "myRobi",
    },
    {
      id: "privacy",
      link: "https://www.stretegic.com/Privacy-Use-and-Disclosure-Policy-HIPAA",
      icon: <BiCheckShield />,
      title: "Privacy",
      newTab: true,
      modifier: "settings",
    },
    {
      id: "addpoints",
      link: "/add-points",
      icon: <RiWallet3Line />,
      title: "Add Points",
      modifier: "rewards",
    },
    {
      id: "helpAndSupport",
      link: "https://www.stretegic.com/support",
      icon: <AiOutlineQuestionCircle />,
      title: "Help & Support",
      newTab: true,
      modifier: "settings",
    },
    {
      id: "termsAndPolicy",
      link: "https://www.stretegic.com/Terms-of-Service",
      icon: <AiOutlineFileText />,
      title: "Terms & Policy",
      newTab: true,
      modifier: "settings",
    },
  ];

  // Check if any profile link is not hidden
  const hasVisibleLinks = profileLinks.some((profileLink) => {
    if (profileLink.id === "addpoints") {
      return (
        checkpermissionFunction(permission, "rewards", user?.role_code) !== "hide"
      );
    }
    return checkpermissionFunction(permission, profileLink.modifier, user?.role_code) !== "hide";
  });

  const LogoutAction = async () => {
    await handleLogout()
    dispatch({ type: "RESET_STORE" })
    if (isConnected) {
      leaveRoom()
      dispatch(handleRemoveWorkspaceRoom());
    }
    if (workspaces?.length) dispatch(handleEmptyWorkspace())
    leaveRoom()
    dispatch(handleRemoveWorkspaceRoom());

  }

  return (
    <div className={`${Styles.profileBox} ${show ? Styles.show : ""}`}>
      <div className={Styles.userbox}>
        <div className={Styles.userImgbox}>
          <Link to="/community">
            <RenderAvatar
              image={user?.profilePicUrl}
              name={`${user?.firstName} ${user?.lastName}`}
              varaint="round"
              size="medium-3"
              customClass="profileBox"
              key={Math.random()}
            />
          </Link>
        </div>

        <div className={Styles.userName}>
          <Link to="/community">
            <h2>
              {user?.firstName} {user?.lastName}
            </h2>
          </Link>
          <p>{user?.employeeId} </p>
        </div>
      </div>

      <div className={Styles.progressBox}>
        <div className={Styles.progressTxt}>
          <p>Brand Progress</p>
          <p> {props?.brandProgress}% </p>
        </div>

        <div className={Styles.progress}>
          <div
            style={{ width: `${props.brandProgress}%` }}
            className={Styles.progressBar}
          ></div>
        </div>
      </div>

      {hasVisibleLinks && (
        <div className={Styles.userProfileLinks}>
          <h3>Account</h3>
          <ul>
            {profileLinks.map((profileLink) => {
              let checkPermissionByRole: "show" | "hide" | "lock";

              // Special handling for "addpoints" to check both modifiers
              if (profileLink.id === "addpoints") {
                const permissionCommunity = checkpermissionFunction(
                  permission,
                  "rewards",
                  user?.role_code
                );


                // Logic: Show if either permission is "show", lock if either is "lock", hide if both are "hide"
                if (permissionCommunity === "show") {
                  checkPermissionByRole = "show";
                } else if (permissionCommunity === "lock") {
                  checkPermissionByRole = "lock";
                } else {
                  checkPermissionByRole = "hide";
                }
              } else {
                // Normal permission check for other links
                checkPermissionByRole = checkpermissionFunction(
                  permission,
                  profileLink.modifier,
                  user?.role_code
                );
              }

              // Hide the item if permission is "hide"
              if (checkPermissionByRole === "hide") return null;

              // Show locked state if permission is "lock"
              if (checkPermissionByRole === "lock") {
                return (
                  <li
                    key={profileLink.id}
                    id="cursor-not-allowed"
                    className="d-flex align-item-center justify-content-between"
                  >
                    <div
                      className={`${Styles.userLinks} d-flex align-items-center gap-2 c-gray`}
                    >
                      {profileLink.icon}
                      <span>{profileLink.title}</span>
                    </div>
                    <IconButton
                      icon={<FiLock className={`${Styles.lockIcon} mx-2 f18 c-gray`} />}
                      content="Upgrade to get access"
                      customClass="adjustThePadding cultureditbtn lockGlobalBtn"
                      tooltipPlacement="auto"
                    />
                  </li>
                );
              }

              // Show the item normally if permission is "show"
              return (
                <li key={profileLink.id}>
                  <Link
                    to={`${profileLink.link}`}
                    className={`${Styles.userLinks} d-flex align-items-center gap-2`}
                    target={profileLink.newTab ? "_blank" : "_self"}
                    onClick={toggleProfileBox}
                  >
                    {profileLink.icon}
                    <span>{profileLink.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <div className={Styles.logoutBtn}>
        <Button
          onClick={LogoutAction}
          label="Log out"
          isLoading={logoutStatus === "pending"}
          variant="filled"
          color="secondary"
        />
      </div>
    </div>
  );
}

export default ProfileBox;