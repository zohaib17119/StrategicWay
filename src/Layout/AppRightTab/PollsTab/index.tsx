import { useEffect, useState } from "react";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import Search from "src/components/common/Search";
import { useLocation, useNavigate } from "react-router-dom";
import SelectOne, { ISelectOneOption, } from "src/components/common/Form/SelectOne";
import WorkspacePollCard from "src/components/Workspace/Card";
import Styles from "./styles.module.scss";
import { FiPlus } from "react-icons/fi";
import WorkspaceRecentTabLoader from "src/components/SkeltonLoaders/WorkspaceRecentTabLoader";
import { handleRemoveWorkspaceRoom, setWorkspaceStorageRoomId } from "src/store/apps/workspace";
import { use100Ms } from "src/hooks/use100Ms";
import { useDispatch } from "react-redux";
import { useAuth } from "src/hooks/useAuth";
import { RootState, useAppSelector } from "src/store";

interface IPollTab {
  workspaceId: string;
  workspaceList: ISelectOneOption[];
  selectedWorkspace: ISelectOneOption;
  setSelectedWorkspace: (e: any) => void;
  callPollApi?: boolean;
  setCallPollApi?: (value: boolean) => void;
}

const PollTab = ({ callPollApi, setCallPollApi = () => { }, workspaceId, workspaceList, selectedWorkspace, setSelectedWorkspace, }: IPollTab) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useAuth();

  const { getPolls } = useWorkspace();
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const polls = useAppSelector((state: RootState) => state.Workspace.polls);
  const status = useAppSelector((state: RootState) => state.Workspace.status);
  const { leaveRoom, joinCall, isConnected } = use100Ms();
  const [searchText, setSearchText] = useState("");
  const [showCreatePollBtn, setShowCreatePollBtn] = useState(false);

  useEffect(() => {
    if (!workspaceId) return;
    getPolls({ workspaceId, page: 1, limit: 20, });
  }, [workspaceId]);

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


  useEffect(() => {
    if (workspace && workspace?.host && workspace?.host === user._id) {
      setShowCreatePollBtn(true);
    } else {
      setShowCreatePollBtn(false);
    }
  }, [selectedWorkspace, workspace]);

  return (
    <>
      <div>
        <div className="my-3">
          <Search placeholder="Search" onChange={(e) => setSearchText(e.target.value)} value={searchText} size="x-small" icon={true} variant="search1" />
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
        <div className="d-flex align-items-center justify-content-between">
          {showCreatePollBtn && (
            <div className={Styles.NewPollsButton} onClick={() => navigate(`/workspacesfile/createpoll?workspace_id=${selectedWorkspace?._id}`)}> <FiPlus />New Polls</div>
          )}
          <div className={Styles.NewPollsButton} onClick={() => navigate(`/workspacesfile/workspacepoll?workspace_id=${selectedWorkspace?._id}`)}> <FiPlus />See More Polls</div>
        </div>
      </div>

      <div style={{ height: '42vh' }} className={`scrollbar-none overflow-y-auto mt-1`}>
        {status === "pending" ? (<WorkspaceRecentTabLoader />) : (
          <>
            {polls?.length ? polls?.map((el) => {
              return (
                <div key={el._id} className={`${Styles.PollCard} mb-2`}>
                  <WorkspacePollCard height={'200px'} pollData={el} />
                  <div className={`${el?.isEnded ? Styles.ended : Styles.notEnded}`}>Ended</div>
                </div>
              );
            })
              : <div className="dflexCenter my-2 justify-content-center">No Polls Found!</div>}
          </>
        )}
      </div>
    </>
  );
};

export default PollTab;