import { memo, useEffect, useState } from "react";
import { useLocation, useSearchParams, } from "react-router-dom";
import Styles from "./styles.module.scss";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import SelectOne, { ISelectOneOption } from "src/components/common/Form/SelectOne";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import RecommendationTab from "./RecommendationTab";
import EngagementTab from "./EngagementTab";
import FilesTab from "./FilesTab";
import MentorshipRecommendationTab from "./MentorshipRecommendationTab";
import MatchupTab from "./MatchupTab";
import ContactsRecommendationTab from "src/pages/CRM/ListTab/ContactsRecommendationTab";
import { RootState, useAppSelector } from "src/store";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import IconButton from "src/components/common/IconButton";
import { FiLock } from "react-icons/fi";
import { useAuth } from "src/hooks/useAuth";

type ITabKeys = "recommendation" | "files" | "engagement";

const AppRightTabs = () => {
  const location = useLocation();
  const { permission, user } = useAuth();
  const [params] = useSearchParams()
  let addContactsInList = params.get('addContactsInList')

  const { getWorkspaces } = useWorkspace();
  const dropdownWorkspaces = useAppSelector((state: RootState) => state.Workspace.dropdownWorkspaces);
  const workspace = useAppSelector((state: RootState) => state.Workspace.workspace);
  const workspaceStorageRoomId = useAppSelector((state: RootState) => state.Workspace.workspaceStorageRoomId);
  const [selectedWorkspace, setSelectedWorkspace] = useState<ISelectOneOption>();
  const [defaultActiveKey, setDefaultActiveKey] = useState<ITabKeys>("recommendation");

  useEffect(() => {
    if (location.pathname.includes("/messages") || location.pathname.includes("/resource-group-page")) {
      setDefaultActiveKey("recommendation");
    }
    else if (location?.pathname?.includes("/engagement") || location.pathname.includes("/sequence")) {
      setDefaultActiveKey("engagement");
    }
    else {
      setDefaultActiveKey("recommendation");
    }
  }, [location]);


  // Priority-based workspace selection to prevent overwriting user's selection
  useEffect(() => {
    if (!dropdownWorkspaces?.length) return;
    
    // Priority 1: Check if we have a workspace from Redux (user's selection)
    // This takes highest priority and will always override any other selection
    if (workspace?._id) {
      setSelectedWorkspace(workspace);
      return;
    }
    
    // Priority 2: Check workspaceStorageRoomId from Redux (restored from localStorage after redirect/refresh)
    // This ensures we restore the correct workspace after Microsoft login redirect or page refresh
    if (workspaceStorageRoomId) {
      const savedWorkspace = dropdownWorkspaces.find(ws => ws._id === workspaceStorageRoomId);
      if (savedWorkspace) {
        setSelectedWorkspace(savedWorkspace);
        return;
      }
    }
    
    // Priority 3: Fallback to first workspace only if no workspace is selected yet
    // This only runs if neither workspace._id nor workspaceStorageRoomId are available
    if (!selectedWorkspace) {
      setSelectedWorkspace(dropdownWorkspaces[0]);
    }
  }, [dropdownWorkspaces?.length, workspace?._id, workspaceStorageRoomId]);

  // Always sync with Redux workspace when it changes (takes highest priority)
  useEffect(() => {
    if (!workspace?._id) return;
    setSelectedWorkspace(workspace);
  }, [workspace?._id]);

  const handleMoreOption = (key: ITabKeys) => {
    setDefaultActiveKey(key);
  };

  const checkRecommendationsPermissionByRole = checkpermissionFunction(permission, "recommendations", user?.role_code)
  const checkFilesTabPermissionByRole = checkpermissionFunction(permission, "files", user?.role_code)
  const checkngagementPermissionByRole = checkpermissionFunction(permission, "engagement", user?.role_code)

  return (
    <div className={Styles.RightTabMainWrapper}>
      <div className={Styles.RightTabMain}>
        <Tabs
          defaultActiveKey={defaultActiveKey}
          transition={false}
          activeKey={defaultActiveKey}
          id="noanim-tab-example"
          className={Styles.TabsMain}
          onSelect={(key) => handleMoreOption(key as ITabKeys)}
        >

          {checkRecommendationsPermissionByRole === "show" ? (
            <Tab eventKey="recommendation" title="Recommendations" tabClassName={defaultActiveKey === "recommendation" ? 'graphik-medium' : ''}>
              {location?.pathname?.includes('mentorship') ?
                <MentorshipRecommendationTab />
                : location?.pathname?.includes('matchup') ?
                  <MatchupTab />
                  :
                  location?.pathname?.includes('crm/add-list') || addContactsInList === "true" ?
                    <ContactsRecommendationTab />
                    :
                    <RecommendationTab />
              }
            </Tab>
          ) : checkRecommendationsPermissionByRole === "lock" ? (
            <Tab
              title={
                <div className={Styles.lockedTabTitle}>
                  <span className={Styles.lockedTabText}>
                    Recommendations
                  </span>
                  <IconButton
                    icon={<FiLock className={Styles.lockIcon} />}
                    content="Upgrade to get Access"
                    customClass={`${Styles.lockIconButton} lockGlobalBtn`}
                    tooltipPlacement="top"
                  />
                </div>
              }
            >
            </Tab>
          ) : null}

          {checkFilesTabPermissionByRole === "show" ? (
            <Tab eventKey="files" title="Files"
              tabClassName={defaultActiveKey === "files" ? 'graphik-medium' : ''}>
              <div>
                {selectedWorkspace?._id ? (
                  <FilesTab
                    workspaceId={selectedWorkspace?._id?.toString()}
                    selectedWorkspace={selectedWorkspace}
                    workspaceList={dropdownWorkspaces}
                    setSelectedWorkspace={(e) => {
                      setSelectedWorkspace(e);
                    }}
                  />
                ) : (
                  <SelectOne
                    value="No workspace found!"
                    disabled={true}
                    placeholder="No workspace found!"
                  />
                )
                }
              </div>
            </Tab>
          ) : checkFilesTabPermissionByRole === "lock" ? (
            <Tab
              title={
                <div className={Styles.lockedTabTitle}>
                  <span className={Styles.lockedTabText}>
                    Files
                  </span>
                  <IconButton
                    icon={<FiLock className={Styles.lockIcon} />}
                    content="Upgrade to get Access"
                    customClass={`${Styles.lockIconButton} lockGlobalBtn`}
                    tooltipPlacement="top"
                  />
                </div>
              }
            >
            </Tab>
          ) : null}

          {checkngagementPermissionByRole === "show" ? (
            <Tab eventKey="engagement" title="Engagement"
              tabClassName={defaultActiveKey === "engagement" ? 'graphik-medium' : ''}>
              <EngagementTab />
            </Tab>
          ) : checkngagementPermissionByRole === "lock" ? (
            <Tab
              title={
                <div className={Styles.lockedTabTitle}>
                  <span className={Styles.lockedTabText}>
                    Engagement
                  </span>
                  <IconButton
                    icon={<FiLock className={Styles.lockIcon} />}
                    content="Upgrade to get Access"
                    customClass={`${Styles.lockIconButton} lockGlobalBtn`}
                    tooltipPlacement="top"
                  />
                </div>
              }
            >
            </Tab>
          ) : null}

        </Tabs>
      </div>
    </div >
  );
};

export default memo(AppRightTabs);
