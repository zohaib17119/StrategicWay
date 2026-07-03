import { useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import RatingTab from "./Components/RatingTabe1";
import StandingsTable from "./Components/StandingsTable/StandingsTable";
import TeamStats from "./Components/TeamStats";
import { useSports } from "src/hooks/form/useSports";
import { getTeamStats } from "src/utils/getSportsData";
import { useAppSelector } from "src/store";

const PlayersStatistics = () => {
  const { getTeamData, getTeamStanding, getSportStandings, store: { teamData, teamStanding, sportStanding, teamStandingStatus } } = useSports(null);
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);


  useEffect(() => {
    getTeamStanding()
    getTeamData()
    getSportStandings()
  }, [selectedSportsModule])
  const teamStat = getTeamStats(teamData, selectedSportsModule);
 console.log("selectedSports", selectedSports)

  return (
    <Row className="p-0 mx-0 mt-4">
      <Col lg={4} className="p-1">
        <TeamStats teamStats={teamStat} />
      </Col>
      <Col lg={5} className="p-1">
        {
          (selectedSports === "mlb") ?
            <StandingsTable teamStanding={sportStanding} />
            :
            <StandingsTable teamStanding={teamStanding} />
        }
      </Col>
      <Col lg={3} className="p-1">
        <RatingTab />
      </Col>
    </Row>
  );
};

export default PlayersStatistics;
