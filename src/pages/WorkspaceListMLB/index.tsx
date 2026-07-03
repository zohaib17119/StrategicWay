import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import Button from 'src/components/common/Button'
import { Col, Row, Tab, Tabs } from "react-bootstrap";
// qa scss
import Style from "./styles.module.scss"
import { useAuth } from "src/hooks/useAuth";
import Heading from 'src/components/common/Heading';
import FilterDropdowns from "src/components/common/FilterDropdowns";
import WorkspaceListComponentMLB from "./WorkspaceListComponentMLB";
import { useAppSelector } from "src/store";
import IconButton from "src/components/common/IconButton";
import { FaLock } from "react-icons/fa6";
//MLB COmpany
const MLBCompany1 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/mlb/mlb-1.png';
const MLBCompany2 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/mlb/mlb-2.png';
const MLBCompany3 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/mlb/mlb-3.png';
const MLBCompany4 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/mlb/mlb-4.jpg';

//UserAvatar
const user1 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/userAvatar/Ellipse-616.png';
const user2 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/userAvatar/Ellipse-617.png';
const user3 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/userAvatar/Ellipse-618.png';
const user4 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/userAvatar/Ellipse-619.png';

const WorkspaceListMLB = () => {
  const { permission, } = useAuth();

  const workspaces = useAppSelector((state) => state.Workspace.workspaces);
  const status = useAppSelector((state) => state.Workspace.status);
  const {
    getWorkspaces,
  } = useWorkspace();
  const navigate = useNavigate();

  const [workspaceFilter, setWorkspaceFilter] = useState("")
  const [filteredWorkspace, setFilteredWorkspace] = useState([])
  const [selectedMonth, setSelectedMonth] = useState(new Date())
  const [selectedYear, setSelectedYear] = useState(new Date())
  const [isFetched, setIsFetched] = useState(false)

  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const workspaceList = useRef(null);

  useEffect(() => {
    getWorkspaces("");
  }, [selectedMonth, selectedYear, isFetched]);

  useEffect(() => {
    if (!workspaceFilter) return

    if (workspaceFilter === "UPCOMING") {
      let currentDate = new Date(); // Get today's date
      let surveys = workspaces.filter(elem => {
        // Assuming elem.startDate is the property representing the start date of the workspace
        let startDate = new Date(elem.startDate);
        return startDate > currentDate;
      });
      setFilteredWorkspace(surveys);
    }

    if (workspaceFilter === "ARCHIVES") {
      let surveys = workspaces.filter(elem => elem.isArchive)
      setFilteredWorkspace(surveys)
    }

  }, [workspaceFilter])
  const ActiveMLBWorkspaces = [
    {
      _id: "workspace1",
      name: "VS Baltimore Ravens",
      photoUri: MLBCompany1,
      sessionStatus: "Active",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-01T10:00:00Z",
    },
    {
      _id: "workspace2",
      name: "VS Boston Red Sox",
      photoUri: MLBCompany2,
      sessionStatus: "Active",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-10T14:00:00Z",
    },
    {
      _id: "workspace3",
      name: "VS Chicago Cubs",
      photoUri: MLBCompany3,
      sessionStatus: "Active",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-15T09:30:00Z",
    },
    {
      _id: "workspace3",
      name: "VS New York Mets",
      photoUri: MLBCompany4,
      sessionStatus: "Active",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-15T09:30:00Z",
    },
    {
      _id: "workspace1",
      name: "VS Baltimore Ravens",
      photoUri: MLBCompany1,
      sessionStatus: "Active",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-01T10:00:00Z",
    },
    {
      _id: "workspace2",
      name: "VS Boston Red Sox",
      photoUri: MLBCompany2,
      sessionStatus: "Active",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-10T14:00:00Z",
    },
    {
      _id: "workspace3",
      name: "VS Chicago Cubs",
      photoUri: MLBCompany3,
      sessionStatus: "Active",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-15T09:30:00Z",
    },
    {
      _id: "workspace3",
      name: "VS New York Mets",
      photoUri: MLBCompany4,
      sessionStatus: "Active",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-07-15T09:30:00Z",
    },
  ];
  const UpcomingMLBWorkspaces = [
    {
      _id: "workspace1",
      name: "VS Baltimore Ravens",
      photoUri: MLBCompany1,
      sessionStatus: "Upcoming",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-01T10:00:00Z",
    },
    {
      _id: "workspace2",
      name: "VS Boston Red Sox",
      photoUri: MLBCompany2,
      sessionStatus: "Upcoming",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-10T14:00:00Z",
    },
    {
      _id: "workspace3",
      name: "VS Chicago Cubs",
      photoUri: MLBCompany3,
      sessionStatus: "Upcoming",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-15T09:30:00Z",
    },
    {
      _id: "workspace3",
      name: "VS New York Mets",
      photoUri: MLBCompany4,
      sessionStatus: "Upcoming",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-15T09:30:00Z",
    },
    {
      _id: "workspace1",
      name: "VS Baltimore Ravens",
      photoUri: MLBCompany1,
      sessionStatus: "Upcoming",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-01T10:00:00Z",
    },
    {
      _id: "workspace2",
      name: "VS Boston Red Sox",
      photoUri: MLBCompany2,
      sessionStatus: "Upcoming",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-10T14:00:00Z",
    },
    {
      _id: "workspace3",
      name: "VS Chicago Cubs",
      photoUri: MLBCompany3,
      sessionStatus: "Upcoming",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-15T09:30:00Z",
    },
    {
      _id: "workspace3",
      name: "VS New York Mets",
      photoUri: MLBCompany4,
      sessionStatus: "Upcoming",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-07-15T09:30:00Z",
    },
  ];
  const ArchiveMLBWorkspaces = [
    {
      _id: "workspace1",
      name: "Baltimore Ravens",
      photoUri: MLBCompany1,
      sessionStatus: "ARCHIVED",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-01T10:00:00Z",
    },
    {
      _id: "workspace2",
      name: "Boston Red Sox",
      photoUri: MLBCompany2,
      sessionStatus: "ARCHIVED",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-10T14:00:00Z",
    },
    {
      _id: "workspace3",
      name: "Chicago Cubs",
      photoUri: MLBCompany3,
      sessionStatus: "ARCHIVED",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-15T09:30:00Z",
    },
    {
      _id: "workspace3",
      name: "New York Mets",
      photoUri: MLBCompany4,
      sessionStatus: "ARCHIVED",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-15T09:30:00Z",
    },
    {
      _id: "workspace1",
      name: "Baltimore Ravens",
      photoUri: MLBCompany1,
      sessionStatus: "ARCHIVED",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-01T10:00:00Z",
    },
    {
      _id: "workspace2",
      name: "Boston Red Sox",
      photoUri: MLBCompany2,
      sessionStatus: "ARCHIVED",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-10T14:00:00Z",
    },
    {
      _id: "workspace3",
      name: "Chicago Cubs",
      photoUri: MLBCompany3,
      sessionStatus: "ARCHIVED",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-08-15T09:30:00Z",
    },
    {
      _id: "workspace3",
      name: "New York Mets",
      photoUri: MLBCompany4,
      sessionStatus: "ARCHIVED",
      description: "BrainStorming our game-winning strategy.",
      participants: [
        {
          profilePicUrl: user1,
          firstName: "John",
        },
        {
          profilePicUrl: user2,
          firstName: "Emma",
        },
        {
          profilePicUrl: user3,
          firstName: "Lucas",
        },
        {
          profilePicUrl: user4,
          firstName: "Lucas",
        },
      ],
      startDate: "2024-07-15T09:30:00Z",
    },
  ];

  return (
    <>

      <section ref={workspaceList}>
        <Row >
          <Col md={3} className="mt-5">
            <Heading label="Matchups" variant="heading1" />
          </Col>
          <Col md={9} className="d-flex justify-content-left mt-4">
            {/* <WorkspaceParticipants /> */}
            {permission["projectsAdmin"] ? (
              <div
                style={{ maxWidth: "500px", minWidth: '300px' }}
                className="create-new-Workspace">
                <Button
                  label="Create New Workspace"
                  size="large"
                  customClasses="f16 mt-4"
                  style={{ height: "56px", maxWidth: "400px", borderRadius: "100px", fontWeight: 'lighter' }}
                  onClick={() => navigate("/workspaces/createworkspaces")}
                />
              </div>
            ) :
              <div
                style={{ maxWidth: "500px", minWidth: '300px' }}
                className="create-new-Workspace">
                <Button
                  label="Create New Workspace"
                  size="large"
                  disable={true}
                  icon={<IconButton
                    icon={<FaLock className={`$f16 mb-2 c-black`} />}
                    content="Upgrade to get access"
                    customClass="adjustThePadding cultureditbtn"
                    tooltipPlacement="auto"
                  />
                  }
                  customClasses="f16 mt-4"
                  style={{ height: "56px", maxWidth: "400px", borderRadius: "100px", fontWeight: 'lighter' }}
                  onClick={() => navigate("/workspaces/createworkspaces")}
                />
              </div>
            }
          </Col>
        </Row>

        <div className="mt-2 position-relative">

          {/* <RiDeleteBin5Line
            className={`position-absolute c-secondary ${Style.deleteIcon}`}
            style={{ top: permission["createNewWorkspaceButton"] ? "85px" : "95px" }} /> */}

          <div>
            <FilterDropdowns
              selectedMonth={selectedMonth}
              setSelectedMonth={setSelectedMonth}
              selectedYear={selectedYear}
              setSelectedYear={setSelectedYear}
              mobileView={true}
              mobileViewStyle={{ top: "28px", right: "10px" }}
            />
          </div>
        </div>
      </section>

      <div>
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
            <WorkspaceListComponentMLB
              workspaces={workspaces}
              status={status}
              selectedMonth={selectedMonth}
              setSelectedMonth={setSelectedMonth}
              selectedYear={selectedYear}
              setSelectedYear={setSelectedYear}
              notFoundMsg={<h5>No workspaces found for this month or they don't exist yet! Get started by creating one <Link className="c-primary" to="/workspaces/createworkspaces">Here</Link></h5>}
              isFetched={isFetched}
              setIsFetched={setIsFetched}
              limit={limit}
              setLimit={setLimit}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              total={100}
              data={ActiveMLBWorkspaces}
            />
          </Tab>
          <Tab
            eventKey="upcoming"
            title="Upcoming"
          >
            <WorkspaceListComponentMLB
              workspaces={filteredWorkspace}
              status={status}
              selectedMonth={selectedMonth}
              setSelectedMonth={setSelectedMonth}
              selectedYear={selectedYear}
              setSelectedYear={setSelectedYear}
              notFoundMsg={<h4>No Upcoming Workspaces Yet ! Try Creating <Link className="c-primary" to="/workspaces/createworkspaces">Here</Link></h4>}
              isFetched={isFetched}
              setIsFetched={setIsFetched}
              limit={limit}
              setLimit={setLimit}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              total={100}
              data={UpcomingMLBWorkspaces}
            />
          </Tab>
          <Tab
            eventKey="archives"
            title="Archives"
          >
            <WorkspaceListComponentMLB
              workspaces={filteredWorkspace}
              status={status}
              selectedMonth={selectedMonth}
              setSelectedMonth={setSelectedMonth}
              selectedYear={selectedYear}
              setSelectedYear={setSelectedYear}
              notFoundMsg={<h4>No Archived Workspaces Yet !</h4>}
              isFetched={isFetched}
              setIsFetched={setIsFetched}
              limit={limit}
              setLimit={setLimit}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              total={100}
              data={ArchiveMLBWorkspaces}
            />
          </Tab>
        </Tabs>
      </div>
    </>
  );
};

export default WorkspaceListMLB;
