import { useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import Styles from "./styles.module.scss";
import TopPlayersPicks from "./Components/TopPlayersPicks/TopPlayersPicks";
import DashboardCards from "../../../components/RecruitingDashboardCards/RecruitingDashboardCards";
import { useSportsRecruitment } from "src/hooks/form/useSportsRecruitment";
import { useAppSelector } from "src/store";
import { useAuth } from "src/hooks/useAuth";
const DashBoard = () => {
  const { permission, } = useAuth();
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);

  const {
    store: {
      dashboardCount,
      recruitmentTopThreeDarftPlayers,
      recruitmentTopThreeFreeAgentsPlayers,
      status,
    },
    getAllDashboardCounts,
    getRecruitmentSportsTopThreeFreeAgents,
    getRecruitmentSportsTopThreeDarft,
  } = useSportsRecruitment();

  useEffect(() => {
    getAllDashboardCounts();
  }, []);

  useEffect(() => {
    getRecruitmentSportsTopThreeFreeAgents(selectedSports);
    getRecruitmentSportsTopThreeDarft(selectedSports);
  }, [selectedSports]);
  return permission["recruitmentAdmin"] ? (
    <div className={Styles.dashboardMain}>
      <div className={Styles.dashboardTabsWrapper}>
        <DashboardCards
          title="Open Positions"
          count={dashboardCount?.openSportsPositions}
        />
        <DashboardCards
          title="Closed Positions"
          count={dashboardCount?.closedSportsPositions}
        />
        <DashboardCards
          title="All Positions"
          count={dashboardCount?.allSportsPositions}
        />
        <DashboardCards title="Prospects" count={dashboardCount?.applied} />
        <DashboardCards
          title="New Players"
          count={dashboardCount?.allApplicants}
        />
        <DashboardCards
          title="Rejected"
          count={dashboardCount?.rejectedApplicants}
        />
      </div>
      <Row>
        <Col md={6}>
          <TopPlayersPicks
            title={"Top 3 Draft Picks"}
            players={recruitmentTopThreeDarftPlayers}
          />
        </Col>
        <Col md={6} className="mb-3">
          <TopPlayersPicks
            title={"Top 3 Free Agents"}
            players={recruitmentTopThreeFreeAgentsPlayers}
          />
        </Col>
      </Row>
    </div>
  ) : null;
};
export default DashBoard;
