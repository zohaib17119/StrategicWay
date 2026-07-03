import { lazy, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import SkeletonLoading from "src/components/SkeletonLoading";
import PageSkeletonLoader from "src/components/SkeltonLoaders/TablePaginationLoader";
import { useDispatch } from "react-redux";
import { handleRemoveWorkspaceRoom, setWorkspaceStorageRoomId } from "src/store/apps/workspace";
import { use100Ms } from "src/hooks/use100Ms";
import { IWorkspaceApi } from "src/types/workspace";
import { Dropdown } from "react-bootstrap";

// Components
import WorkspaceJoinModal from "src/components/Workspace/JoinModal";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { StatusCode } from "src/constants/apiResponses";
import DeleteModalComponent from "src/components/common/DeleteModal/DeleteModal";
import CommonModal from "src/components/Modals/CommonModal";
import WorkspaceEditModal from "src/components/WorkspaceEditModal";
import Styles from "./styles.module.scss"
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import { domainConfig } from "src/hooks/useDomainConfig";
import { FaChevronDown } from "react-icons/fa";
import moment from "moment";
import { useSports } from "src/hooks/form/useSports";
import { RootState , useAppSelector } from "src/store";
import { toast } from "react-toastify";
import { useAuth } from "src/hooks/useAuth";
import { useSelector } from "react-redux";
import WorkSpaceSwitchModal from "../common/WorkSpaceSwitchModal/WorkSpaceSwitchModal";

const RenderAvatar = lazy(() => import("src/components/common/RenderAvatar"));
const profileimage = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/profileImage.png"

export interface IDeviceChoice {
  name: string;
  deviceId: string;
}

export interface IWorkspaceMediaConfig {
  camera: IDeviceChoice | null;
  mic: IDeviceChoice | null;
  speaker: IDeviceChoice | null;
}

const WorkspaceListComponent = ({ archiveWorkspaces = false, tabName, workspaces, status, notFoundMsg, isFetched, setIsFetched, currentPage, limit, total, setLimit, setCurrentPage, }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { leaveRoom, isConnected } = use100Ms();
  const { getOpponentID } = useSports(null);

  const [showModal, setModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedWorkspace, setWorkspace] = useState<IWorkspaceApi>();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { deleteWorkspace, updateWorkspace } = useWorkspace();
  const workspaceStatus = useAppSelector((state) => state?.Workspace?.status);
  const { permission, user, } = useAuth();
  const [showSwitchModal, setShowSwitchModal] = useState(false);
  const [newSelectedWorkspace, setNewSelectedWorkspace] = useState<IWorkspaceApi>();

  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const { IsSidebarOpen } = useSelector((state: any) => state.LayoutActions);
  const isOwner = (workspace) => workspace?.createdBy === user?._id;

  const openModal = () => {
    setModal(true);
  };

  const handleConfirmWorkspaceSwitch = () => {
    setShowSwitchModal(false);
    moveToWorksapce(newSelectedWorkspace);
  };

  const handleNavigation = (currentPathName: string, selectedWorkspace: any) => {
    let currentRoute = currentPathName;
    if (currentRoute.includes('/workspace-list')) {
      navigate(`/workspacesfile/workspacefiles?id=${selectedWorkspace?._id}`);
    }
    if (currentRoute.includes('/matchup-list')) {
      navigate(`/matchupfile/matchupfiles?id=${selectedWorkspace?._id}`)
    }
  }


  const triggerMicPermission = () => {
    openModal();
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(async (stream) => {
        stream.getTracks().forEach(t => t.stop());

        // Try camera permission on first join as well (optional, should not block).
        try {
          const videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
          videoStream.getTracks().forEach((t) => t.stop());
        } catch (cameraErr) {
          console.warn("Camera permission denied/blocked:", cameraErr);
        }

        window.dispatchEvent(new CustomEvent("workspace-media-permission-granted"));
      })
      .catch(err => {
        console.error("Mic permission denied/blocked:", err);
        setModal(false);
        toast.error("Please allow Microphone permission to join a workspace.");
      });
  };


  const selectWorkspace = async (selectedWorkspace: IWorkspaceApi) => {
    const now = moment();
    if (
      moment(selectedWorkspace?.startDate).isAfter(now) &&
      (selectedWorkspace?.createdBy !== user?._id) &&
      selectedWorkspace?.status === "UPCOMING"
    ) {
      toast.error("This workspace is not Active yet.");
      return;
    }

    // Already inside a workspace?
    const currentRoom = localStorage.getItem("workspaceRoom")
      ? JSON.parse(localStorage.getItem("workspaceRoom")).workspaceId
      : "";

    if (currentRoom && currentRoom !== selectedWorkspace?._id) {
      // Save selected workspace + open modal
      setWorkspace(selectedWorkspace);
      setNewSelectedWorkspace(selectedWorkspace);
      setShowSwitchModal(true);
      return;
    }

    setWorkspace(selectedWorkspace);
    getOpponentID(selectedWorkspace?.sportsOponentId);

    const localStorageSettings = localStorage.getItem("workspaceMediaConfig");
    if (!localStorageSettings) {
      triggerMicPermission();
      return;
    }

    try {
      const cfg: IWorkspaceMediaConfig = JSON.parse(localStorageSettings);
    if (!cfg?.mic || !cfg?.speaker) {
      triggerMicPermission();
    } else {
      moveToWorksapce(selectedWorkspace);
    }
    } catch {
      localStorage.removeItem("workspaceMediaConfig");
      triggerMicPermission();
    }
  };


  const moveToWorksapce = (selectedWorkspace: IWorkspaceApi) => {
    const currentRoom = localStorage.getItem("workspaceRoom")
      ? JSON.parse(localStorage.getItem("workspaceRoom")!).workspaceId
      : "";

    if (currentRoom !== selectedWorkspace?._id) {
      if (isConnected) leaveRoom();
      dispatch(handleRemoveWorkspaceRoom());
      dispatch(setWorkspaceStorageRoomId(selectedWorkspace?._id))
      localStorage.setItem("workspaceRoom", JSON.stringify({
        workspaceId: selectedWorkspace?._id,
      }));
    }
    handleNavigation(location?.pathname, selectedWorkspace);
  };


  const handleRemainingParticipantsCount = (participants) => {
    const remainingParticipants = participants.slice(4)
    return `+${remainingParticipants.length}` || "0"
  }

  const handleDeleteWorkspace = async () => {
    setShowDeleteModal(false)
    const { payload } = await deleteWorkspace(selectedWorkspace?._id)
    if (payload.statusCode === StatusCode.SUCCESS) {
      setIsFetched(!isFetched)
      const currentRoom = localStorage.getItem("workspaceRoom")
        ? JSON.parse(localStorage.getItem("workspaceRoom")).workspaceId
        : "";
      if (selectedWorkspace?._id == currentRoom) {
        console.log("Leaving room");
        leaveRoom();
        dispatch(handleRemoveWorkspaceRoom());
      }
    }
  }

  const handleDeleteModal = (workspace: IWorkspaceApi) => {
    setShowDeleteModal(true)
    setWorkspace(workspace)
  }

  const handleEditModal = (workspace: IWorkspaceApi) => {
    setShowEditModal(true)
    setWorkspace(workspace)
  }

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setCurrentPage(1);
    setIsOpen(false)
  };

  const archiveWorkspace = async (workspace) => {
    if (!workspace) return;
    try {
      updateWorkspace({
        ...workspace,
        status: 'ARCHIVE'
      })
      setIsFetched(!isFetched);
    } catch (error) {
      console.log("Failed to archive workspace:", error);
    }
  };
  const unArchiveWorkspace = async (workspace) => {
    if (!workspace) return;
    try {
      updateWorkspace({
        ...workspace,
        status: 'ACTIVE'
      })
      setIsFetched(!isFetched);
    } catch (error) {
      console.log("Failed to Unrchive workspace:", error);
    }
  }

  return (
    <Row className="m-1">
      <SkeletonLoading
        loaded={(status === "pending") || (workspaceStatus === "pending") ? false : true}
        loader={<PageSkeletonLoader qty={8} />}
      >
        <WorkspaceJoinModal
          show={showModal}
          setShow={setModal}
          handleClick={() => moveToWorksapce(selectedWorkspace)}
        />
        <div className={"dflexCenter justify-content-end c-primary my-3"}>
          <p className="graphik-medium f18">Items Per Page</p>
          <div className={Styles.customDropdownContainer}>
            <div className={`${Styles.customDropdown} mx-3`} onClick={() => setIsOpen(!isOpen)}>
              <span className="f14 c-black graphik-reg">{limit}</span>
              <FaChevronDown className="graphik-reg c-black f14 ms-2" />
            </div>
            {isOpen &&
              <ul className={`graphik-medium ${Styles.dropdownMenuItemsPerPage}`}>
                <li onClick={() => handleLimitChange(10)} className={`mt-1 ${Styles.dropdownItem}`}>10</li>
                <li onClick={() => handleLimitChange(15)} className={`${Styles.dropdownItem}`}>15</li>
                <li onClick={() => handleLimitChange(20)} className={`${Styles.dropdownItem}`}>20</li>
              </ul>
            }
          </div>
          <p className="ms-1 graphik-medium f18">{((currentPage - 1) * limit) + 1} - {Math.min(currentPage * limit, total)} of {total} items</p>
        </div>

        {workspaces?.length ? workspaces?.map((workspace, index) => {
          return (
            <Col key={workspace?._id} className="my-2" md={6} onClick={() => selectWorkspace(workspace)}>
              <div className={`${Styles.WorkspaceCardMainWrapper} ${archiveWorkspaces ? Styles.WorkspaceCardMainGrayBG : ""}`}>
                <div className={`${Styles.AvatarWrkspace}`}>
                  <RenderAvatar
                    image={!workspace?.photoUri ? domainConfig.logos.workspace : workspace?.photoUri}
                    name={workspace?.name}
                    size="large"
                  />
                </div>

                <div className="d-flex w-100 justify-content-between">
                  <div className={`${Styles.leftPortion}`}>
                    <div className={`${Styles.WorkspaceHeading}  ${Styles.WorkspacetabTopHeading} ${archiveWorkspaces ? 'c-secondary' : ""}`}>{tabName}</div>
                    <div className={`${Styles.WorkspaceName} ${IsSidebarOpen ? Styles.WorkspaceNameWidthLinit : Styles.WorkspaceNameWidthLinitOpen}`}>{workspace?.name}</div>
                    <div className={`${Styles.WorkspaceDescription} ${IsSidebarOpen ? Styles.WorkspaceDescWidthLinitOpen : Styles.WorkspaceDescWidthLinit}`}>{workspace?.description}</div>
                    <div className={`${Styles.joinedUsers} flex-wrap d-flex align-items-center`}>
                      {workspace?.participants?.slice(0, 4)?.map((participant, index) => {
                        if (index > 4) return
                        return (
                          <RenderAvatar
                            key={index}
                            image={participant?.profilePicUrl ?? profileimage}
                            name={participant?.firstName}
                            varaint="round"
                            size="xx-small"
                          />
                        );
                      })}
                      {workspace?.participants?.length > 4 && (
                        <span>{handleRemainingParticipantsCount(workspace?.participants)}</span>
                      )}
                    </div>
                  </div>
                  <div className={`${Styles.rightPortion}`}>
                    <div className="d-flex flex-column align-items-end">
                      {(permission['tasksAdmin'] || isOwner(workspace)) && (
                        <div className="mb-2">
                          <Dropdown className={`${Styles.dots}`} onClick={(e) => e.stopPropagation()}>
                            <Dropdown.Toggle className={Styles.dotIcon}>
                              <HiOutlineDotsHorizontal />
                            </Dropdown.Toggle>
                            <Dropdown.Menu className={Styles.dropdownMenu}>
                              <Dropdown.Item onClick={() => handleEditModal(workspace)}>
                                Edit Workspace
                              </Dropdown.Item>
                              <Dropdown.Item onClick={() => handleDeleteModal(workspace)}>
                                Delete Workspace
                              </Dropdown.Item>
                              <Dropdown.Item
                                onClick={() => (tabName === "Archived" ? unArchiveWorkspace(workspace) : archiveWorkspace(workspace))}>
                                {tabName === "Archived" ? "Unarchive Workspace" : "Archive Workspace"}
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>)}
                      <div className={Styles.WorkspaceTime}>
                        {workspace?.startDate ? moment(workspace?.startDate)?.format("MMM D, YYYY") : moment(workspace?.createdAt)?.format("MMM D, YYYY")}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          );
        })
          : <div className="text-center w-100 mt-5">
            {notFoundMsg}
          </div>
        }
      </SkeletonLoading>

      <WorkspaceEditModal
        opendia={showEditModal}
        setOpendia={setShowEditModal}
        handleClosedia={() => setShowEditModal(false)}
        workspace_id={selectedWorkspace?._id}
        selectedWorkspace={selectedWorkspace}
        fetchAll={true}
        isFetched={isFetched}
        setIsFetched={setIsFetched}
      />

      <CommonModal
        show={showDeleteModal}
        setShow={setShowDeleteModal}
        Component={<DeleteModalComponent setShow={setShowDeleteModal} onSubmit={handleDeleteWorkspace} deleteValueKey="workspace" deleteValueTitle={selectedWorkspace?.name} />}
      />

      <CommonModal
        show={showSwitchModal}
        setShow={setShowSwitchModal}
        Component={
          <WorkSpaceSwitchModal
            currentWorkspaceName={workspace?.name}
            newWorkspaceName={newSelectedWorkspace?.name}
            onSubmit={handleConfirmWorkspaceSwitch}
            setShow={setShowSwitchModal}
          />
        }
      />
    </Row >
  );
};

export default WorkspaceListComponent;
