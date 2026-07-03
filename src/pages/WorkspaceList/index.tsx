import Style from "./styles.module.scss"
import { Suspense, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import { Tab, Tabs } from "react-bootstrap";
import WorkspaceListComponent from "../../components/WorkspaceListComponent";
import PaginationComponent from "src/components/Pagination";
import Search from "src/components/common/Search";
import { RootState, useAppSelector } from "src/store";
import { FaLock, FaPlus } from "react-icons/fa6";
import { use100Ms } from "src/hooks/use100Ms";
import IconButton from "src/components/common/IconButton";
import { useAuth } from "src/hooks/useAuth";
import { useSelector } from "react-redux";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'

const index = () => {
  const isFirstRender = useRef(true);
  const navigate = useNavigate();
  const { permission, user } = useAuth();
  const { peers } = use100Ms();
  const { getWorkspaces } = useWorkspace();
  const [param, setParam] = useSearchParams()
  let facing = param.get("tab") || "ACTIVE"
  const [isFetched, setIsFetched] = useState(false)
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [limit, setLimit] = useState(6);

  const workspaces = useAppSelector((state: RootState) => state.Workspace.workspaces);
  const handleAllWorkspaceStatus = useAppSelector((state: RootState) => state.Workspace.handleAllWorkspaceStatus);
  const total = useAppSelector((state: RootState) => state.Workspace.total);
  const { IsSidebarOpen } = useSelector((state: any) => state.LayoutActions);

  const fetchTasks = async () => {
    await getWorkspaces(`page=${currentPage}&limit=${limit}&search=${searchText ?? ""}&status=${facing?.toUpperCase()}`);
  };

  useEffect(() => {
    fetchTasks()
  }, [currentPage, limit, facing, isFetched]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const delay = setTimeout(() => {
      fetchTasks()
      setCurrentPage(1);
    }, 1200);
    return () => clearTimeout(delay);
  }, [searchText]);

  const handleChange = (e: any) => {
    const searchValue = e?.target?.value;
    setSearchText(searchValue);
  }
  return (
    <>
      <section >
      <div className={`mb-3 flex-wrap gap-3 ${IsSidebarOpen ? Style.headingAndBtnSideBarOpen : Style.headingAndBtn}`}>
          <Heading label="Workspaces" variant="heading1" customClasses="graphik-medium" />

          <div className={`${Style.CreateGoalBtnWidth}`}>
            {permission["projectsAdmin"] ? (
              <Button
                label="Create New Workspace"
                variant="outlined"
                color="black"
                size="large"
                icon={<FaPlus />}
                style={{ marginLeft: '30px' }}
                customClasses="AdjustThepaddingOfCreateFormButtonCultureCheck"
                onClick={() => navigate("/workspaces/createworkspaces")}
              />
            ) :
              <Button
                label="Create New Workspace"
                variant="outlined"
                color="black"
                size="large"
                disable={true}
                icon={<IconButton
                  icon={<FaLock className={`$f16 mb-2 c-black`} />}
                  content="Upgrade to get access"
                  customClass="adjustThePadding cultureditbtn"
                  tooltipPlacement="auto"
                />
                }
                style={{ marginLeft: '30px' }}
                customClasses="AdjustThepaddingOfCreateFormButtonCultureCheck"
              />
            }
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="text-center f26 mt-5 fw-bolder"><p>Loading...</p></div>}>
        <div className="w-100 position-relative">
          <Tabs
            defaultActiveKey={facing}
            transition={false}
            id="noanim-tab-example"
            className={`${Style.workspaceTabHeading} workspacelists_appcss`}
            onSelect={(e) => {
              if (e === "ACTIVE") {
                setParam({ tab: "ACTIVE" })
              }
              if (e === "UPCOMING") {
                setParam({ tab: "UPCOMING" })
              }
              if (e === "Archive") {
                setParam({ tab: "Archive" })
              }
            }}
          >
            <Tab
              eventKey="ACTIVE"
              title="Active"
            >
              <WorkspaceListComponent
                workspaces={workspaces}
                status={handleAllWorkspaceStatus}
                notFoundMsg={<h5>No workspaces found for this month or they don't exist yet! Get started by creating one <Link className="c-primary" to="/workspaces/createworkspaces">Here</Link></h5>}
                isFetched={isFetched}
                setIsFetched={setIsFetched}
                limit={limit}
                setLimit={setLimit}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                total={total}
                tabName="Active"
              />
            </Tab>
            <Tab
              eventKey="UPCOMING"
              title="Upcoming"
            >
              <WorkspaceListComponent
                workspaces={workspaces}
                status={handleAllWorkspaceStatus}
                notFoundMsg={<h4>No Upcoming Workspaces Yet ! Try Creating <Link className="c-primary" to="/workspaces/createworkspaces">Here</Link></h4>}
                isFetched={isFetched}
                setIsFetched={setIsFetched}
                limit={limit}
                setLimit={setLimit}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                total={total}
                tabName="Upcoming"
              />
            </Tab>
            <Tab
              eventKey="Archive"
              title="Archives"
            >
              <WorkspaceListComponent
                workspaces={workspaces}
                status={handleAllWorkspaceStatus}
                notFoundMsg={<h4>No Archived Workspaces Yet !</h4>}
                isFetched={isFetched}
                setIsFetched={setIsFetched}
                limit={limit}
                setLimit={setLimit}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                total={total}
                tabName="Archived"
                archiveWorkspaces={true}
              />
            </Tab>
          </Tabs>
          <div className={` ${Style.searchBarAfterTabs}`}>
            <Search
              placeholder="Search"
              icon={true}
              variant="search1"
              iconColor="primary"
              onChange={handleChange}
            />
          </div>
        </div>
        <div className={`${peers?.length > 0 ? Style.paginationWrapperRoomJoined : Style.paginationWrapper}`}>
          <PaginationComponent
            currentPage={currentPage}
            limit={limit}
            setCurrentPage={setCurrentPage}
            total={total}
          />
        </div>
      </Suspense>
    </>
  );
};

export default index;