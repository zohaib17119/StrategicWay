import Style from "./styles.module.scss"
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Tab, Tabs } from "react-bootstrap";
import WorkspaceListComponent from "../../components/WorkspaceListComponent";
import PaginationComponent from "src/components/Pagination";
import Search from "src/components/common/Search";
import { useSports } from "src/hooks/form/useSports";
import { useAppSelector } from "src/store";
import IconButton from "src/components/common/IconButton";
import { FaLock } from "react-icons/fa6";
import { useAuth } from "src/hooks/useAuth";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'

const index = () => {
  const isFirstRender = useRef(true);
  const navigate = useNavigate();
  const { permission, } = useAuth();
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);

  const { getAllSportsWorkspace, store: { sportsWorkspaceData, status } } = useSports(null);
  const [workspaceFilter, setWorkspaceFilter] = useState("ACTIVE")
  const [isFetched, setIsFetched] = useState(false)
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [limit, setLimit] = useState(10);

  const fetchTasks = async () => {
    await getAllSportsWorkspace(`sports=${selectedSports}&page=${currentPage}&limit=${limit}&status=${workspaceFilter}&search=${searchText ?? ""}`);
  };

  useEffect(() => {
    fetchTasks()
  }, [currentPage, limit, workspaceFilter]);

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
        <div className="d-flex dflexCenter justify-content-start w-100">
          <div>
            <Heading label="Matchups" variant="heading1" customClasses="f40 graphik-medium mt-3" />
          </div>
          <div>
            <div className="mt-2 ">
              {permission["projectsAdmin"] ? (
                <Button
                  label="Create New Workspace"
                  size="large"
                  customClasses="f16 mt-4"
                  style={{ height: "55px", width: "300px", borderRadius: "100px", marginLeft: '30px' }}
                  onClick={() => navigate("/workspaces/createworkspaces?type=MATCHUP")}
                />
              ) :
                <Button
                  label="Create New Workspace"
                  disable={true}
                  size="large"
                  customClasses="f16 mt-4"
                  style={{ height: "55px", width: "300px", borderRadius: "100px", marginLeft: '30px' }}
                  icon={<IconButton
                    icon={<FaLock className={`$f16 mb-2 c-black`} />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding cultureditbtn"
                    tooltipPlacement="auto"
                  />}
                />
              }
            </div>
          </div>
        </div>
      </section>

      <div className="w-100 position-relative">
        <Tabs
          defaultActiveKey="active"
          transition={false}
          id="noanim-tab-example"
          className={`${Style.workspaceTabHeading} workspacelists_appcss`}
          onSelect={(e) => {
            if (e === "active") {
              setWorkspaceFilter("ACTIVE")
            }
            if (e === "upcoming") {
              setWorkspaceFilter("UPCOMING")
            }
            if (e === "archives") {
              setWorkspaceFilter("ARCHIVE")
            }
          }}
        >
          <Tab
            eventKey="active"
            title="Active"
          >
            <WorkspaceListComponent
              workspaces={
                "result" in sportsWorkspaceData?.data
                  ? sportsWorkspaceData?.data.result
                  : []
              }
              status={status}
              notFoundMsg={<h5>No workspaces found for this month or they don't exist yet! Get started by creating one <Link className="c-primary" to="/workspaces/createworkspaces?type=MATCHUP">Here</Link></h5>}
              isFetched={isFetched}
              setIsFetched={setIsFetched}
              limit={limit}
              setLimit={setLimit}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              total={
                "count" in sportsWorkspaceData?.data
                  ? sportsWorkspaceData?.data.count
                  : 0
              }
              tabName="Active"
            />
          </Tab>
          <Tab
            eventKey="upcoming"
            title="Upcoming"
          >
            <WorkspaceListComponent
              workspaces={
                "result" in sportsWorkspaceData?.data
                  ? sportsWorkspaceData?.data.result
                  : []
              }
              status={status}
              notFoundMsg={<h4>No Upcoming Workspaces Yet ! Try Creating <Link className="c-primary" to="/workspaces/createworkspaces?type=MATCHUP">Here</Link></h4>}
              isFetched={isFetched}
              setIsFetched={setIsFetched}
              limit={limit}
              setLimit={setLimit}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              total={
                "count" in sportsWorkspaceData?.data
                  ? sportsWorkspaceData?.data.count
                  : 0
              }
              tabName="Upcoming"

            />
          </Tab>
          <Tab
            eventKey="archives"
            title="Archives"
          >
            <WorkspaceListComponent
              workspaces={
                "result" in sportsWorkspaceData?.data
                  ? sportsWorkspaceData?.data.result
                  : []
              }
              status={status}
              notFoundMsg={<h4>No Archived Workspaces Yet !</h4>}
              isFetched={isFetched}
              setIsFetched={setIsFetched}
              limit={limit}
              setLimit={setLimit}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              total={
                "count" in sportsWorkspaceData?.data
                  ? sportsWorkspaceData?.data.count
                  : 0
              }
              tabName="Archives"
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

      <div className={Style.paginationWrapper}>
        <PaginationComponent
          currentPage={currentPage}
          limit={limit}
          setCurrentPage={setCurrentPage}
          //@ts-ignore
          total={sportsWorkspaceData?.data?.count}
        />
      </div>

    </>
  );
};

export default index;

