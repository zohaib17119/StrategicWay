import { useEffect, useState } from "react";
import Heading from "src/components/common/Heading";
import Styles from "./styles.module.scss";
import global from "src/global.module.scss";
import SkeletonLoading from "src/components/SkeletonLoading";
import PlayerRosterTableLoader from "src/components/SkeltonLoaders/PlayerRosterTableLoader";
import { useAppSelector } from "src/store";
import { useSports } from "src/hooks/form/useSports";
const StandingTable = ({ teamStanding }) => {
    const { store: { teamStandingStatus } } = useSports(null);
  
  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);
  const limit = 10;

  const [standings, setStandings] = useState([]);

  useEffect(() => {
    if (teamStanding && selectedSportsModule) {
      let extractedData = [];

      // Determine which sport is selected and extract data accordingly
      switch (selectedSportsModule) {
        case 'washington-wizards':
          extractedData = extractBasketballStandings(teamStanding);
          break;
        case 'minnesota-timberwolves':
          extractedData = extractBasketballStandings(teamStanding);
          break;
        case 'atlanta-falcons':
          extractedData = extractFootballStandings(teamStanding);
          break;
        case 'atlanta-braves':
          extractedData = extractBaseballStandings(teamStanding);
          break;
          case 'philadelphia-phillies':
          extractedData = extractBaseballStandings(teamStanding);
          break;
        case 'la-clippers':
          extractedData = extractBasketballStandings(teamStanding);
          break;
        case 'atlanta-hawks':
          extractedData = extractBasketballStandings(teamStanding);
          break;
        default:
          break;
      }

      // Sort the extracted data by wins
      const sortedStandings = extractedData.slice().sort((a, b) => parseInt(b.wins, 10) - parseInt(a.wins, 10));
      setStandings(sortedStandings);
    }
  }, [teamStanding, selectedSportsModule]);

  const extractBasketballStandings = (teamStanding) => {
    if (!teamStanding?.data?.teamStandings?.children?.[0]?.standings?.entries) return [];

    return teamStanding?.data?.teamStandings?.children?.[0]?.standings?.entries
      .map(team => ({
        team: team?.team?.displayName,
        wins: team?.stats[15]?.value,
        losses: team?.stats[7]?.value,
        pct: team?.stats[14]?.value,
        pf: team?.stats[12]?.value,
        pa: team?.stats[11]?.value
      }));
  };

  const extractFootballStandings = (teamStanding) => {
    if (!teamStanding?.data?.teamStandings?.[0]?.standings) return [];
    return teamStanding?.data?.teamStandings?.[0]?.standings
      .map(team => ({
        team: team?.team,
        wins: team?.stats[10]?.value,
        losses: team?.stats[2]?.value,
        pct: team?.stats[9]?.value,
        pf: team?.stats[6]?.value,
        pa: team?.stats[5]?.value
      }));
  };

  const extractBaseballStandings = (teamStanding) => {    
    if (!teamStanding?.data?.standing?.standings?.entries || !Array.isArray(teamStanding.data.standing.standings.entries)) {
      console.log("No teamStandings array found");
      return [];
    }

    return teamStanding.data.standing?.standings?.entries.map((teamData, index) => {
      const team = teamData?.team || {};
      const stats = teamData?.stats || [];
      
      return {
        team: team.displayName || team.name || `Team ${index + 1}`,
        wins: stats[18]?.value || stats.find(s => s.name === 'wins')?.value || "0",
        losses: stats[9]?.value || stats.find(s => s.name === 'losses')?.value || "0", 
        pct: stats[17]?.value || stats.find(s => s.name === 'winPercent')?.value || "0.000",
        pf: stats[14]?.value || stats.find(s => s.name === 'pointsFor')?.value || "0",
        pa: stats[13]?.value || stats.find(s => s.name === 'pointsAgainst')?.value || "0",
        gamesBehind: stats.find(s => s.name === 'gamesBehind')?.value || "0",
        homeRecord: stats.find(s => s.name === 'homeWins')?.value + '-' + stats.find(s => s.name === 'homeLosses')?.value || "",
        awayRecord: stats.find(s => s.name === 'awayWins')?.value + '-' + stats.find(s => s.name === 'awayLosses')?.value || ""
      };
    });
  };
  return (
    <>
      <div className={`${global.cardboxshadowqa} `}>
        <div className="row p-0 m-0">
          <div className="col-md-12 p-0 m-0">
            <div className={Styles.teamHeading}>
              <Heading
                label={selectedSportsModule == "washington-wizards" || selectedSportsModule === "minnesota-timberwolves" || selectedSportsModule === "la-clippers"
                  ? `${(new Date()).getFullYear()} Southeast Standings` :
                  selectedSportsModule == 'atlanta-falcons'
                    ? `${(new Date()).getFullYear()} NFC South Standings` :
                    selectedSportsModule == 'atlanta-braves'
                      ? `${(new Date()).getFullYear()} NL East Standings` : null}
                variant="heading4"
                className="graphik-medium f18 mt-0"
              />

            </div>
          </div>
        </div>

        <div className={`${Styles.AdjustTheHeightOfTable}`}>


          <div className={Styles.TableMainWrapper}>

            <table>
              <thead className={Styles.TableHead}>
                <tr>
                  <th><Heading label="TEAM" variant="heading4" className="graphik-semibold f18 c-gray" /></th>
                  <th><Heading label="W" variant="heading4" className="graphik-semibold f18 c-gray text-center" /></th>
                  <th><Heading label="L" variant="heading4" className="graphik-semibold f18 c-gray text-center" /></th>
                  <th><Heading label="PCT" variant="heading4" className="graphik-semibold f18 c-gray text-center" /></th>
                  <th><Heading label="PF" variant="heading4" className="graphik-semibold f18 c-gray text-center" /></th>
                  <th><Heading label="PA" variant="heading4" className="graphik-semibold f18 c-gray text-center" /></th>
                </tr>
              </thead>
              <SkeletonLoading loaded={teamStandingStatus === 'success'} loader={<PlayerRosterTableLoader rows={5} columns={6} />}>
                <tbody>
                  {standings.map((team, index) => (
                    <tr key={index} className={Styles.trHover}>
                      <td><Heading label={team?.team || "Unknown Team"} variant="heading4" className="graphik-reg f18" /></td>
                      <td className="text-center"><Heading label={team?.wins || "0"} variant="heading4" className="graphik-reg f18" /></td>
                      <td className="text-center"><Heading label={team?.losses || "0"} variant="heading4" className="graphik-reg f18" /></td>
                      <td className="text-center"><Heading label={team?.pct ? parseFloat(team.pct).toFixed(3) : "0.000"} variant="heading4" className="graphik-reg f18" /></td>
                      <td className="text-center"><Heading label={team?.pf || "0"} variant="heading4" className="graphik-reg f18" /></td>
                      <td className="text-center"><Heading label={team?.pa || "0"} variant="heading4" className="graphik-reg f18" /></td>
                    </tr>
                  ))}
                </tbody>
              </SkeletonLoading>
            </table>



          </div>
        </div >
        {/* <div className={`row row-cols-12 my-3 text-center`}>
        <PaginationComponent
          currentPage={1}
          limit={limit}
          setCurrentPage={() => { }}
          total={10}
        />
      </div> */}
      </div>
    </>
  );
};

export default StandingTable;