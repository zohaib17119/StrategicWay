import Styles from "./styles.module.scss";
import Dropdown from 'react-bootstrap/Dropdown';
import { FiMoreHorizontal } from "react-icons/fi";
import { use100Ms } from "src/hooks/use100Ms";
import RenderAvatar from "../RenderAvatar";
import { modifyRoleNames } from "src/business/Workspace";
import { HMSPeer } from "@100mslive/react-sdk";

interface IWorkspaceUserCard {
  image: string | any;
  name: string;
  _id: string;
  role: string;
  togglePinUser: (peerId: string, isPinned?: boolean) => void
  isPinned: boolean
  peer?: HMSPeer;
  changeMemberRole?: (newRole: string, memberId: string) => void;
}

function WorkspaceUserCard(props: IWorkspaceUserCard) {
  const { LocalPeer, removePeer, changePeerRole, toggleRemoteAudio } = use100Ms(props.peer)

  const handleChangeRole = async (role: "speaker" | "contributor" | "host" | "listener" | "viewer" | "cohost") => {
    if (!props.peer) return;

    let userId = JSON.parse(props.peer?.metadata?.replaceAll(`'`, `"`))?.userId;
    let newRole = modifyRoleNames(role);

    if (newRole === 'listeners') {
      toggleRemoteAudio();
    }

    const success = await changePeerRole(role, props._id);
    if (success && props.changeMemberRole) {
      props.changeMemberRole(newRole, userId);
    }
  };

  return (
    <div className={`${Styles.WorkspaceUserCardMainWrapper} WorkspaceUserCardMainWrap`}>
      {(LocalPeer?.roleName === "host" || LocalPeer?.roleName === "cohost") && LocalPeer?.id !== props._id ?
        <Dropdown placement="left-start" className="peopleDropDown">
          <Dropdown.Toggle variant="transparent" id={`dropdown-${props._id}`} className="dropdown-qambar f20 d-block ml-auto">
            <FiMoreHorizontal />
          </Dropdown.Toggle>

          <Dropdown.Menu>

            {/* Pin / Unpin */}
            {LocalPeer?.id !== props._id && (
              <Dropdown.Item
                onClick={() =>
                  !props.isPinned
                    ? props.togglePinUser(props._id, true)
                    : props.togglePinUser(props._id, false)
                }
              >
                {!props.isPinned ? "Pin to Top" : "Unpin From Top"}
              </Dropdown.Item>
            )}

            {/* Host can promote anyone except host/cohost */}
            {LocalPeer?.roleName === "host" &&
              props.role !== "host" &&
              props.role !== "cohost" && (
                <Dropdown.Item onClick={() => handleChangeRole("cohost")}>
                  Change to Host
                </Dropdown.Item>
              )}

            {/* Host OR Cohost can change contributor↔speaker/listener, but cohost cannot change cohost */}
            {(LocalPeer?.roleName === "host" ||
              (LocalPeer?.roleName === "cohost" && props.role !== "cohost")) &&
              props.role !== "host" && (
                <>
                  {/* Change to Contributor */}
                  {props.role !== "contributor" && (
                    <Dropdown.Item onClick={() => handleChangeRole("contributor")}>
                      Change to Contributor
                    </Dropdown.Item>
                  )}

                  {/* Toggle Speaker / Listener */}
                  <Dropdown.Item
                    onClick={() =>
                      handleChangeRole(
                        props.role === "speaker" ? "listener" : "speaker"
                      )
                    }
                  >
                    Change to {props.role === "speaker" ? "Listener" : "Speaker"}
                  </Dropdown.Item>
                </>
              )}

            {/* Remove peer (Host can remove anyone except host; cohost cannot remove cohost) */}
            {(LocalPeer?.roleName === "host" ||
              (LocalPeer?.roleName === "cohost" && props.role !== "cohost")) &&
              props.role !== "host" && (
                <Dropdown.Item
                  onClick={() =>
                    removePeer(
                      props._id,
                      "You have been removed from the workspace by the admin"
                    )
                  }
                  className="c-secondary"
                >
                  Remove from Workspace
                </Dropdown.Item>
              )}
          </Dropdown.Menu>

        </Dropdown>
        : <div className={Styles.emptySpace}></div>}
      <div className={Styles.WorkspaceUserCardMain}>
        {props.image ? (<img fetchPriority="high" decoding="async" loading="lazy" src={props.image} alt={props.name} />) : (
          <RenderAvatar
            name={`${props.name}`}
            varaint="round"
            size="small"
          />
        )}
        <div
          className={Styles.userName}
          title={props.name}
          aria-label={props.name}
        >
          {props.name}
        </div>
      </div>
    </div>
  );
}

export default WorkspaceUserCard;
