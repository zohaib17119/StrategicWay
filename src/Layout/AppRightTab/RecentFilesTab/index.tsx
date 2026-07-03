import Search from "src/components/common/Search";
import SelectOne, { ISelectOneOption, } from "src/components/common/Form/SelectOne";
import { Tab, Tabs } from "react-bootstrap";
import RecentlyViewed from "./Components/RecentlyViewed";
import RecentlyUpdated from "./Components/RecentlyUpdated";
import "./styles.css"
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { use100Ms } from "src/hooks/use100Ms";
import { handleRemoveWorkspaceRoom, setWorkspaceStorageRoomId } from "src/store/apps/workspace";
import { RootState, useAppSelector } from "src/store";
interface IRecentFilesTab {
  workspaceId: string;
  workspaceList: ISelectOneOption[];
  selectedWorkspace: ISelectOneOption;
  setSelectedWorkspace: (e: any) => void;
}

const RecentFilesTab = ({ workspaceId, workspaceList, selectedWorkspace, setSelectedWorkspace }: IRecentFilesTab) => {
  const location = useLocation();
  const dispatch = useDispatch();

  const { leaveRoom } = use100Ms();
  const recentTabStatus = useAppSelector((state : RootState) => state.Workspace.recentTabStatus);
  const [tabKey, setTabKey] = useState<"recentlyViewed" | "recentlyUpdated">('recentlyViewed');

  const [searchRecentText, setSearchRecentText] = useState("")
  const [searchUpdatedText, setSearchUpdatedText] = useState("")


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
    <div>
      <div>
        <div className="my-3">
          {tabKey === "recentlyViewed" ?
            <Search  onChange={(e) => setSearchRecentText(e.target.value)} value={searchRecentText} placeholder={"Search recently viewed files"} size="medium" icon={true} variant="search1" />
            :
            <Search  onChange={(e) => setSearchUpdatedText(e.target.value)} value={searchUpdatedText} placeholder={"Search recently updated files"} size="medium" icon={true} variant="search1" />
          }
        </div>
        <div>
          {workspaceList?.length ? (
            <SelectOne
              value={selectedWorkspace}
              options={workspaceList}
              onChange={handleWorkspaceChange}
              disabled={location?.pathname?.startsWith("/workspacesfile") || recentTabStatus === "pending"}
            />
          ) : (
            <SelectOne
              value="No workspace found!"
              disabled={true}
              placeholder="No workspace found!"
            />
          )}
        </div>
        <div className="RecentTabMain ">
          <Tabs
            defaultActiveKey={tabKey}
            transition={false}
            activeKey={tabKey}
            onSelect={(k: "recentlyViewed" | "recentlyUpdated") => {
              setTabKey(k)
              if (searchRecentText) setSearchRecentText('')
            }}
            id="noanim-tab-example"
          >
            <Tab eventKey="recentlyViewed" title="Recently Viewed" >
              <RecentlyViewed workspaceId={workspaceId} searchText={searchRecentText} />
            </Tab>
            <Tab eventKey="recentlyUpdated" title="Recently Updated" >
              <RecentlyUpdated workspaceId={workspaceId} searchText={searchUpdatedText} />
            </Tab>
          </Tabs>
        </div>
      </div>
    </div >
  );
};

export default RecentFilesTab;
