import { useEffect, useState } from "react";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { alldocumentExtensions } from "src/utils/fileextenions";
import Search from "src/components/common/Search";
import Styles from "./styles.module.scss";
import { useNavigate, useLocation } from "react-router-dom";
import SelectOne, { ISelectOneOption } from "src/components/common/Form/SelectOne";
import WorkspaceFileCard from "src/components/WorkspaceFileCard";
import WorkspaceAgendaTabLoader from "src/components/SkeltonLoaders/WorkspaceAgendaTabLoader";
import { FiPlus } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { handleRemoveWorkspaceRoom, setWorkspaceStorageRoomId } from "src/store/apps/workspace";
import { use100Ms } from "src/hooks/use100Ms";
import { RootState, useAppSelector } from "src/store";

interface IAgendaTab {
  workspaceId: string;
  workspaceList: ISelectOneOption[];
  selectedWorkspace: ISelectOneOption;
  setSelectedWorkspace: (e: any) => void;
}

const AgendaTab = ({ workspaceId, workspaceList, selectedWorkspace, setSelectedWorkspace }: IAgendaTab) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { getAgendaByWorkspaceIdForDropdown, joinRoom } = useWorkspace();
  const agenda = useAppSelector((state: RootState) => state.Workspace.agenda);
  const menuStatus = useAppSelector((state: RootState) => state.Workspace.menuStatus);
  const { leaveRoom, joinCall, isConnected, LocalPeer } = use100Ms();
  const [docsList, setDocsList] = useState([]);
  const [searchText, setSearchText] = useState("");
  const userRole = LocalPeer?.roleName;

  useEffect(() => {
    if (!agenda || !Array.isArray(agenda)) return;
    const workspaceDocs = agenda?.filter((file) => alldocumentExtensions.includes(file.extension));
    setDocsList(workspaceDocs);
  }, [agenda]);

  useEffect(() => {
    if (!workspaceId) return;
    getAgendaByWorkspaceIdForDropdown({ workspaceId });
  }, [workspaceId]);

  useEffect(() => {
    if (!workspaceId) return;
    const delay = setTimeout(() => {
      getAgendaByWorkspaceIdForDropdown({ workspaceId, searchText });
    }, 1200);

    return () => clearTimeout(delay);
  }, [workspaceId, searchText]);


  const selectWorkspace = (selectedWorkspace: ISelectOneOption) => {
    setSelectedWorkspace(selectedWorkspace);
    moveToWorkspace(selectedWorkspace);
  };

  const moveToWorkspace = (selectedWorkspace: ISelectOneOption) => {
    const workspaceRoom = localStorage.getItem("workspaceRoom");
    if (!workspaceRoom) {
      return;
    }

    const currentRoom = JSON.parse(workspaceRoom).workspaceId;
    if (!currentRoom) {
      return;
    }

    if (currentRoom !== selectedWorkspace?._id) {
      leaveRoom();
      dispatch(handleRemoveWorkspaceRoom());
      dispatch(setWorkspaceStorageRoomId(selectedWorkspace?._id))
      localStorage.setItem("workspaceRoom", JSON.stringify({
        workspaceId: selectedWorkspace?._id,
      }));
    }
  };

  const handleWorkspaceChange = (selectedOption: ISelectOneOption) => {
    selectWorkspace(selectedOption);
  };


  return (
    <>
      <div>
        <div className="my-3">

          <Search placeholder="Search"
            onChange={(e) => setSearchText(e.target.value)}
            value={searchText}
            size="x-small"
            icon={true}
            variant="search1" />
        </div>
        <div>
          {workspaceList?.length ? (
            <SelectOne
              value={selectedWorkspace}
              options={workspaceList}
              onChange={handleWorkspaceChange}
              disabled={location?.pathname?.startsWith("/workspacesfile")}
            />
          ) : (
            <SelectOne
              value="No workspace found!"
              disabled={true}
              placeholder="No workspace found!"
            />
          )}
        </div>
        <div
          className={`${Styles.NewAgendaButton} ${userRole == "listener" ? Styles.DisabledDocButton : ""}`}
          onClick={userRole == "listener" ? undefined : () => navigate(`/workspacesfile/agenda?id=${selectedWorkspace?._id}`)}
        >
          New Doc <FiPlus />
        </div>
      </div>

      <div style={{ height: '42vh' }} className={`scrollbar-none overflow-y-auto mt-1`}>
        <div>
          {menuStatus === "pending" ? (
            <WorkspaceAgendaTabLoader />
          ) : (
            <div>
              {docsList?.length ? (
                <div className={`mt-2 dflexCenter justify-content-between`}>
                  {docsList.map((file) => (
                    <div key={file._id} className={`flex-47`}>
                      <WorkspaceFileCard
                        workspaceId={workspaceId}
                        file={file}
                        variant="small"
                        menuDocs={true}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className={`dflexCenter my-2 justify-content-center`}>No Document Found!</div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AgendaTab;