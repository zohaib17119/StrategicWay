import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useWorkspace } from "src/hooks/form/useWorkspace";
import Button from 'src/components/common/Button'
import { Col, Row, Tab, Tabs } from "react-bootstrap";
import IconButton from "src/components/common/IconButton";
// qa scss
import Style from "./styles.module.scss"
import { useAuth } from "src/hooks/useAuth";
import FilterDropdowns from "src/components/common/FilterDropdowns";
import WorkspaceListComponentMLB from "./WorkspaceListComponentNFL";
import { FaLock } from "react-icons/fa6";
//NFL COmpany
const NFLCompany3 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nfl/Arizona-Cardinals-Logo.png';
const NFLCompany1 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nfl/stretegic-C-(masking-shape)-(clone)-(1).png';
const NFLCompany2 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nfl/stretegic-C-(masking-shape)-(clone)-(2).png';
const NFLCompany4 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nfl/stretegic-C-(masking-shape)-(clone)-(4).png';

//UserAvatar
const user1 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/userAvatar/Ellipse-616.png';
const user2 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/userAvatar/Ellipse-617.png';
const user3 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/userAvatar/Ellipse-618.png';
const user4 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/userAvatar/Ellipse-619.png';

const WorkspaceListNFL = () => {
  const { permission } = useAuth();
  const {
    getWorkspaces,
    store: { workspaces, status },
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
    getWorkspaces(`month=${selectedMonth.getMonth() + 1}&year=${selectedYear.getFullYear()}`);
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
  const ActiveNFLWorkspaces = [
    {
      _id: "workspace1",
      name: "VS Arizona Cardinals",
      photoUri: NFLCompany1,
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
      name: "VS Baltimore Ravens",
      photoUri: NFLCompany2,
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
      name: "VS New York Giants",
      photoUri: NFLCompany3,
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
      name: "VS Dallas Cowboys",
      photoUri: NFLCompany4,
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
      name: "VS Arizona Cardinals",
      photoUri: NFLCompany1,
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
      name: "VS Baltimore Ravens",
      photoUri: NFLCompany2,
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
      name: "VS New York Giants",
      photoUri: NFLCompany3,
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
      name: "VS Dallas Cowboys",
      photoUri: NFLCompany4,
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
  ];
  const UpcomingNFLWorkspaces = [
    {
      _id: "workspace1",
      name: "VS Arizona Cardinals",
      photoUri: NFLCompany1,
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
      name: "VS Baltimore Ravens",
      photoUri: NFLCompany2,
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
      name: "VS New York Giants",
      photoUri: NFLCompany3,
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
      name: "VS Dallas Cowboys",
      photoUri: NFLCompany4,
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
      name: "VS Arizona Cardinals",
      photoUri: NFLCompany1,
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
      name: "VS Baltimore Ravens",
      photoUri: NFLCompany2,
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
      name: "VS New York Giants",
      photoUri: NFLCompany3,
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
      name: "VS Dallas Cowboys",
      photoUri: NFLCompany4,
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
  ];
  const ArchiveNFLWorkspaces = [
    {
      _id: "workspace1",
      name: "Arizona Cardinals",
      photoUri: NFLCompany1,
      sessionStatus: "Archived",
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
      name: "Baltimore Ravens",
      photoUri: NFLCompany2,
      sessionStatus: "Archived",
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
      name: "New York Giants",
      photoUri: NFLCompany3,
      sessionStatus: "Archived",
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
      name: "Dallas Cowboys",
      photoUri: NFLCompany4,
      sessionStatus: "Archived",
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
      name: "Arizona Cardinals",
      photoUri: NFLCompany1,
      sessionStatus: "Archived",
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
      name: "Baltimore Ravens",
      photoUri: NFLCompany2,
      sessionStatus: "Archived",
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
      name: "New York Giants",
      photoUri: NFLCompany3,
      sessionStatus: "Archived",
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
      name: "Dallas Cowboys",
      photoUri: NFLCompany4,
      sessionStatus: "Archived",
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
  ];

  return (
    <>
      <section ref={workspaceList}>
        <Row >
          <Col md={3} className="mt-5">
            {/* <Heading label="Matchups" variant="heading1" /> */}
          </Col>
          <Col md={9} className="d-flex justify-content-left mt-4">
            {/* <WorkspaceParticipants /> */}
            {!permission["projectsAdmin"] ? (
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
                  />}
                  customClasses="f16 mt-4"
                  style={{ height: "56px", maxWidth: "400px", borderRadius: "100px", fontWeight: 'lighter' }}
                />
              </div>}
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
              data={ActiveNFLWorkspaces}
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
              data={UpcomingNFLWorkspaces}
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
              data={ArchiveNFLWorkspaces}
            />
          </Tab>
        </Tabs>
      </div>
    </>
  );
};

export default WorkspaceListNFL;
