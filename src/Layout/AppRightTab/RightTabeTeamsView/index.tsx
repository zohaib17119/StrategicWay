import TeamViewTable from "./NFLMLBTeamViewTable";
import NBATeamViewTable from "./NBATeamViewTable";
import MLBTeamViewTable from "./MLBTeamViewTable";
import VSTeams from "./VSTeams";
//NFL
const NFLteam1 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/altantafalconsicon.png";
const NFLteam2 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nfl/stretegic-C-(masking-shape)-(clone)-(1).png";

//NBA
import { useAppSelector } from "src/store";

const RightTabeTeamsView = () => {
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);


  const NFLteamsImage = [
    {
      team1: NFLteam1,
      team2: NFLteam2,
      firstTeam: "View Roster",
      secondTeam: "View Roster",
    },
  ];
  const offenseData = {
    headers: [
      {
        pos: "Pos",
        team1Name: "Atlanta Falcons",
        team2Name: "Baltimore Ravens",
      },
    ],
    rows: [
      { pos: "QB", atlanta: "Kirk Cousins", baltimore: "Lamar Jackson" },
      { pos: "RB", atlanta: "Bijan Robinson", baltimore: "Derrick Henry" },
      { pos: "WR", atlanta: "Drake London", baltimore: "Zay Flowers" },
      { pos: "WR", atlanta: "Darnell Mooney", baltimore: "Rashod Bateman" },
      {
        pos: "WR",
        atlanta: "Ray-Ray McCloud III",
        baltimore: "Nelson Agholor",
      },
      { pos: "TE", atlanta: "Kyle Pitts", baltimore: "Mark Andrews" },
      { pos: "FB", atlanta: "Robert Burns", baltimore: "Patrick Ricard" },
      { pos: "LT", atlanta: "Jake Matthews", baltimore: "Ronnie Stanley" },
      { pos: "LG", atlanta: "Matthew Bergeron", baltimore: "Andrew Vorhees" },
      { pos: "C", atlanta: "Drew Dalman", baltimore: "Tyler Linderbaum" },
      { pos: "RG", atlanta: "Chris Lindstrom", baltimore: "Ben Cleveland" },
      { pos: "RT", atlanta: "Kaleb McGary", baltimore: "Roger Rosengarten" },
    ],
  };
  const defenseData = {
    headers: [
      {
        pos: "Pos",
        team1Name: "Atlanta Falcons",
        team2Name: "Baltimore Ravens",
      },
    ],
    rows: [
      { pos: "DE", atlanta: "John Doe", baltimore: "Jane Smith" },
      { pos: "DT", atlanta: "Michael Johnson", baltimore: "Eric Brown" },
      { pos: "LB", atlanta: "Tom White", baltimore: "Steve Black" },
      { pos: "CB", atlanta: "Will Green", baltimore: "James Blue" },
      { pos: "S", atlanta: "Gary Red", baltimore: "Henry Yellow" },
    ],
  };
  const benchData = {
    headers: [
      {
        pos: "Pos",
        team1Name: "Atlanta Falcons",
        team2Name: "Baltimore Ravens",
      },
    ],
    rows: [
      { pos: "PK", atlanta: "Younghoe Koo", baltimore: "Justin Tucker" },
      { pos: "P", atlanta: "Bradley Pinion", baltimore: "Jordan Stout" },
      { pos: "H", atlanta: "Bradley Pinion", baltimore: "Jordan Stout" },
      { pos: "PR", atlanta: "Ray-Ray McCloud III", baltimore: "Deonte Harty" },
      { pos: "KR", atlanta: "Ray-Ray McCloud III", baltimore: "Deonte Harty" },
      { pos: "LS", atlanta: "Liam McCullough", baltimore: "Nick Moore" },
    ],
  };

  return (
    <>
      {selectedSportsModule === "washington-wizards" || selectedSportsModule === "minnesota-timberwolves" || selectedSportsModule === "la-clippers" || selectedSportsModule === "atlanta-hawks" ? (
        <>
          <NBATeamViewTable />
        </>
      ) : selectedSportsModule === "atlanta-falcons" ? (
        <>
          <VSTeams
            VSHeading="MatchUp"
            teamsInfo={NFLteamsImage}
            ShowVSAndUnderLine={true}
          />
          <TeamViewTable
            TeamType="Offense"
            TeamTableData={offenseData.rows}
            TeamTableHeadData={offenseData.headers}
          />
          <TeamViewTable
            TeamType="Defense"
            TeamTableData={defenseData.rows}
            TeamTableHeadData={defenseData.headers}
          />
          <TeamViewTable
            TeamType="Bench"
            TeamTableData={benchData.rows}
            TeamTableHeadData={benchData.headers}
          />
        </>
      ) 
      : selectedSportsModule === "atlanta-braves" ? (
        <>
          <MLBTeamViewTable />
        </>
      ) 
      : selectedSportsModule === "philadelphia-phillies" ? (
        <>
          <MLBTeamViewTable />
        </>
      )
      : null}
    </>
  );
};

export default RightTabeTeamsView;
