import { useEffect, useState } from "react";
import TeamHeader from "./components/TeamHeader";
import RosterTable from "./components/RosterTable";
import RosterGrid from "./components/RosterGrid";
const mlblogoUrl = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/mlb/Vector.png";
const nbalogoUrl = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nba/logo-(31)-1.png";
const nfllogoUrl = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/playersImages/Rectangle-13080.png";
import { useAuth } from "src/hooks/useAuth";
import { useSports } from "src/hooks/form/useSports";
import { useAppSelector } from "src/store";
import phillies from '../../assets/phillies-logo.png'

const nbateamData = {
  teamName: "Washington Wizards",
  logoUrl: nbalogoUrl,
  year: "2023-24",
};
const nflteamData = {
  teamName: "Atlanta Falcons",
  logoUrl: nfllogoUrl,
  year: "2023-24",
};
const mlbteamData = {
  teamName: 'Atlanta Braves',
  logoUrl: mlblogoUrl,
  year: '2023-24',
};
const philadelphiaPhillies = {
  teamName: 'Philadelphia Phillies',
  logoUrl: phillies,
  year: '2023-24',
};


const PlayerRoster = () => {
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);
  const selectedSports = useAppSelector((state) => state.auth.selectedSports);

  const { getTeamRoster, store: { teamRoster, teamRosterById } } = useSports(null);
  const [isGridView, setIsGridView] = useState(false);

  const handleViewChange = () => {
    setIsGridView(!isGridView);
  };

  if (!nbateamData) {
    return <div>Loading...</div>;
  }
  useEffect(() => {
    getTeamRoster()
  }, [selectedSportsModule])

  return (
    <>
      {(selectedSportsModule === "washington-wizards" || selectedSportsModule === "minnesota-timberwolves") || selectedSportsModule === "la-clippers" || selectedSportsModule === "atlanta-hawks" && selectedSports === "nba"  ? (
        <>
          <TeamHeader
            teamName={teamRoster?.data?.teamName || "N/A"}
            logoUrl={teamRoster?.data?.teamLogo?.[0]?.href || "N/A"}
            year={nbateamData?.year || "N/A"}
            onViewChange={handleViewChange}
            onClickGridState={isGridView}
          />
          {isGridView ? (
            <RosterGrid data={teamRoster} />
          ) : (
            <RosterTable title="2023-24 Team Roster" data={teamRoster} />
          )}
        </>
      ) : selectedSportsModule === "atlanta-falcons" ? (
        <>
          <TeamHeader
            teamName={nflteamData?.teamName || "N/A"}
            logoUrl={nflteamData?.logoUrl || "N/A"}
            year={nflteamData?.year || "N/A"}
            onViewChange={handleViewChange}
            onClickGridState={isGridView}
          />
          {isGridView ? (
            <RosterGrid data={teamRoster} />
          ) : (
            <RosterTable title="2023-24 Team Roster" data={teamRoster} />
          )}
        </>
      ) : selectedSportsModule === "atlanta-braves" ? (
        <>
          <TeamHeader
            teamName={mlbteamData?.teamName || "N/A"}
            logoUrl={mlbteamData?.logoUrl || "N/A"}
            year={mlbteamData?.year || "N/A"}
            onViewChange={handleViewChange}
            onClickGridState={isGridView}
          />
          {isGridView ? (
            <RosterGrid data={teamRoster} />
          ) : (
            <RosterTable title="2023-24 Team Roster" data={teamRoster} />
          )}
        </>
      )
      : selectedSportsModule === "philadelphia-phillies" ? (
        <>
          <TeamHeader
            teamName={philadelphiaPhillies?.teamName || "N/A"}
            logoUrl={philadelphiaPhillies?.logoUrl || "N/A"}
            year={philadelphiaPhillies?.year || "N/A"}
            onViewChange={handleViewChange}
            onClickGridState={isGridView}
          />
          {isGridView ? (
            <RosterGrid data={teamRoster} />
          ) : (
            <RosterTable title="2023-24 Team Roster" data={teamRoster} />
          )}
        </>
      ) : null}
    </>
  );
};

export default PlayerRoster;
