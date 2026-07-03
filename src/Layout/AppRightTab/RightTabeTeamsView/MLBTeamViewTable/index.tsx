import { useEffect, useState } from 'react'
import { Tab, Tabs } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import Styles from './styles.module.scss'
import { useSports } from 'src/hooks/form/useSports';
import { useNavigate } from 'react-router-dom';
import VSTeams from '../VSTeams';
import { useAppSelector } from 'src/store';

const MLBTeamViewTable = () => {
  const [key, setKey] = useState('team1');
  const { 
    getTeamRoster, 
    getTeamRosterById, 
    store: { teamRoster, teamRosterById, opponnetTeamId } 
  } = useSports(null);
  const [loadingTeam1, setLoadingTeam1] = useState(true);
  const [loadingTeam2, setLoadingTeam2] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();

  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);

  useEffect(() => {
    if (teamRoster?.data?.players?.length) {
      setLoadingTeam1(false);
    }
  }, [teamRoster]);

  useEffect(() => {
    if (teamRosterById?.data?.players?.length) {
      setLoadingTeam2(false);
    }
  }, [teamRosterById]);

  useEffect(() => {
    if (!loadingTeam1 && !loadingTeam2) {
      setLoaded(true);
    }
  }, [loadingTeam1, loadingTeam2]);

  useEffect(() => {
    getTeamRoster();
    if (opponnetTeamId) {
      getTeamRosterById(opponnetTeamId);
    }
  }, [opponnetTeamId, selectedSportsModule])

  // Dynamic team logos and info
  const MLBteamsImage = [
    {
      team1: teamRoster?.data?.teamLogo?.[0]?.href || "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/mlb/Vector.png",
      team2: teamRosterById?.data?.teamLogo?.[0]?.href || "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/mlb/Ellipse-552.png",
      firstTeam: "View Roster",
      secondTeam: "View Roster",
    },
  ];

  // Dynamic starting pitchers
  const MLBteamsCaptainImage = [
    {
      team1: teamRoster?.data?.players?.find(player => 
        player?.meta?.position?.displayName === "Starting Pitcher" || 
        player?.meta?.position?.displayName === "P"
      )?.meta?.headshot?.href || "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/mlb/Ellipse-551-(1).png",
      team2: teamRosterById?.data?.players?.find(player => 
        player?.meta?.position?.displayName === "Starting Pitcher" || 
        player?.meta?.position?.displayName === "P"
      )?.meta?.headshot?.href || "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/mlb/Ellipse-552@2x.png",
      firstTeam: (() => {
        const pitcher = teamRoster?.data?.players?.find(player => 
          player?.meta?.position?.displayName === "Starting Pitcher" || 
          player?.meta?.position?.displayName === "P"
        );
        return pitcher ? `${pitcher.meta.firstName} ${pitcher.meta.lastName}` : "Bryce Elder";
      })(),
      secondTeam: (() => {
        const pitcher = teamRosterById?.data?.players?.find(player => 
          player?.meta?.position?.displayName === "Starting Pitcher" || 
          player?.meta?.position?.displayName === "P"
        );
        return pitcher ? `${pitcher.meta.firstName} ${pitcher.meta.lastName}` : "Colin Rea";
      })(),
    },
  ];

  const handleClick = (playerId) => {
    if (playerId) {
      navigate(`/roster/playerstats/${playerId}`);
    }
  };

  // Dynamic batting lineup data
  const battingLineupData = teamRoster?.data?.players?.slice(0, 9).map((player, index) => {
    const opposingPlayer = teamRosterById?.data?.players?.[index];
    return {
      pos: index + 1,
      team1Player: `${player?.meta?.firstName} ${player?.meta?.lastName}` || "--",
      team2Player: opposingPlayer ? `${opposingPlayer?.meta?.firstName} ${opposingPlayer?.meta?.lastName}` : "--",
      team1Id: player?._id,
      team2Id: opposingPlayer?._id
    };
  }) || [
    { pos: 1, team1Player: "Marcell Ozuna", team2Player: "Aaron Civale", team1Id: null, team2Id: null },
    { pos: 2, team1Player: "Aaron Bummer", team2Player: "Bryan Hudson", team1Id: null, team2Id: null },
    { pos: 3, team1Player: "Jesse Chavez", team2Player: "Jared Koenig", team1Id: null, team2Id: null },
    { pos: 4, team1Player: "Max Fried", team2Player: "Nick Mears", team1Id: null, team2Id: null },
    { pos: 5, team1Player: "Grant Holmes", team2Player: "Frankie Montas", team1Id: null, team2Id: null },
    { pos: 6, team1Player: "Raisel Iglesias", team2Player: "Tobias Myers", team1Id: null, team2Id: null },
    { pos: 7, team1Player: "Luke Jackson", team2Player: "Joel Payamps", team1Id: null, team2Id: null },
    { pos: 8, team1Player: "Joe Jiménez", team2Player: "Elvis Peguero", team1Id: null, team2Id: null },
    { pos: 9, team1Player: "Pierce Johnson", team2Player: "Freddy Peralta", team1Id: null, team2Id: null }
  ];

  // Dynamic fielding data
  const fieldingData = (() => {
    const positions = ["P", "C", "1B", "2B", "3B", "SS", "LF", "CF", "RF"];
    
    return positions.map(pos => {
      const team1Player = teamRoster?.data?.players?.find(player => 
        player?.meta?.position?.abbreviation === pos
      );
      const team2Player = teamRosterById?.data?.players?.find(player => 
        player?.meta?.position?.abbreviation === pos
      );

      return {
        pos: pos,
        team1Player: team1Player ? `${team1Player.meta.firstName} ${team1Player.meta.lastName}` : "--",
        team2Player: team2Player ? `${team2Player.meta.firstName} ${team2Player.meta.lastName}` : "--",
        team1Id: team1Player?._id,
        team2Id: team2Player?._id
      };
    });
  })() || [
    { pos: "P", team1Player: "Max Fried", team2Player: "Freddy Peralta", team1Id: null, team2Id: null },
    { pos: "C", team1Player: "Sean Murphy", team2Player: "William Contreras", team1Id: null, team2Id: null },
    { pos: "1B", team1Player: "Matt Olson", team2Player: "Tyler Black", team1Id: null, team2Id: null },
    { pos: "2B", team1Player: "Ozzie Albies", team2Player: "Brice Turang", team1Id: null, team2Id: null },
    { pos: "3B", team1Player: "Austin Riley", team2Player: "Joey Ortiz", team1Id: null, team2Id: null },
    { pos: "SS", team1Player: "Orlando Arcia", team2Player: "Willy Adames", team1Id: null, team2Id: null },
    { pos: "LF", team1Player: "Jarred Kelenic", team2Player: "Christian Yelich", team1Id: null, team2Id: null },
    { pos: "CF", team1Player: "Michael Harris II", team2Player: "Sal Frelick", team1Id: null, team2Id: null },
    { pos: "RF", team1Player: "Ronald Acuna Jr.", team2Player: "Jackson Chourio", team1Id: null, team2Id: null }
  ];

  const teamsName = [
    {
      team1Name: teamRoster?.data?.teamName?.split(" ").pop() || "Braves",
      team2Name: teamRosterById?.data?.teamName?.split(" ").pop() || "Brewers",
    }
  ];

  // Team 1 (Our Team) Data - Both Batting and Fielding
  const team1BattingData = teamRoster?.data?.players?.slice(0, 9).map((player, index) => ({
    pos: index + 1,
    player: `${player?.firstName} ${player?.lastName}` || "--",
    playerId: player?._id
  })) || [
    { pos: 1, player: "Marcell Ozuna", playerId: null },
    { pos: 2, player: "Aaron Bummer", playerId: null },
    { pos: 3, player: "Jesse Chavez", playerId: null },
    { pos: 4, player: "Max Fried", playerId: null },
    { pos: 5, player: "Grant Holmes", playerId: null },
    { pos: 6, player: "Raisel Iglesias", playerId: null },
    { pos: 7, player: "Luke Jackson", playerId: null },
    { pos: 8, player: "Joe Jiménez", playerId: null },
    { pos: 9, player: "Pierce Johnson", playerId: null }
  ];

  const team1FieldingData = (() => {
    const positions = ["P", "C", "1B", "2B", "3B", "SS", "LF", "CF", "RF"];
    
    return positions.map(pos => {
      const player = teamRoster?.data?.players?.find(player => 
        player?.meta?.position?.abbreviation === pos
      );

      return {
        pos: pos,
        player: player ? `${player.firstName} ${player.lastName}` : "--",
        playerId: player?._id
      };
    });
  })() || [
    { pos: "P", player: "Max Fried", playerId: null },
    { pos: "C", player: "Sean Murphy", playerId: null },
    { pos: "1B", player: "Matt Olson", playerId: null },
    { pos: "2B", player: "Ozzie Albies", playerId: null },
    { pos: "3B", player: "Austin Riley", playerId: null },
    { pos: "SS", player: "Orlando Arcia", playerId: null },
    { pos: "LF", player: "Jarred Kelenic", playerId: null },
    { pos: "CF", player: "Michael Harris II", playerId: null },
    { pos: "RF", player: "Ronald Acuna Jr.", playerId: null }
  ];

  // Team 2 (Opponent Team) Data - Both Batting and Fielding
  console.log("teamRoster", teamRoster);
  const team2BattingData = teamRosterById?.data?.players?.slice(0, 9).map((player, index) => ({
    pos: index + 1,
    player: `${player?.firstName} ${player?.lastName}` || "--",
    playerId: player?._id
  })) || [
    { pos: 1, player: "Aaron Civale", playerId: null },
    { pos: 2, player: "Bryan Hudson", playerId: null },
    { pos: 3, player: "Jared Koenig", playerId: null },
    { pos: 4, player: "Nick Mears", playerId: null },
    { pos: 5, player: "Frankie Montas", playerId: null },
    { pos: 6, player: "Tobias Myers", playerId: null },
    { pos: 7, player: "Joel Payamps", playerId: null },
    { pos: 8, player: "Elvis Peguero", playerId: null },
    { pos: 9, player: "Freddy Peralta", playerId: null }
  ];

  const team2FieldingData = (() => {
    const positions = ["P", "C", "1B", "2B", "3B", "SS", "LF", "CF", "RF"];
    
    return positions.map(pos => {
      const player = teamRosterById?.data?.players?.find(player => 
        player?.meta?.position?.abbreviation === pos
      );

      return {
        pos: pos,
        player: player ? `${player.meta.firstName} ${player.meta.lastName}` : "--",
        playerId: player?._id
      };
    });
  })() || [
    { pos: "P", player: "Freddy Peralta", playerId: null },
    { pos: "C", player: "William Contreras", playerId: null },
    { pos: "1B", player: "Tyler Black", playerId: null },
    { pos: "2B", player: "Brice Turang", playerId: null },
    { pos: "3B", player: "Joey Ortiz", playerId: null },
    { pos: "SS", player: "Willy Adames", playerId: null },
    { pos: "LF", player: "Christian Yelich", playerId: null },
    { pos: "CF", player: "Sal Frelick", playerId: null },
    { pos: "RF", player: "Jackson Chourio", playerId: null }
  ];

  return (
    <div>
      <VSTeams
        VSHeading="MatchUp"
        teamsInfo={MLBteamsImage}
        ShowVSAndUnderLine={true}
      />
      <VSTeams
        VSHeading="Starting Pitcher"
        teamsInfo={MLBteamsCaptainImage}
        ShowVSAndUnderLine={false}
      />
      
      <div className={`${Styles.dropdownTable} mlb-lineup-tabs`}>
        <Tabs
          id="mlb-lineup-tabs"
          activeKey={key}
          onSelect={(k) => setKey(k)}
          className={Styles.TabHeader}
        >
          <Tab eventKey="team1" title={
            <div className={Styles.InboxTaskNavigationMain}>
              <div className={Styles.InboxTaskNavigationName}>
                <Heading
                  label={teamRoster?.data?.teamName?.split(" ").pop() || "Braves"}
                  variant="heading4"
                  className="graphik-reg f16 mb-2"
                />
              </div>
            </div>
          }>
            {/* Batting Lineup Section */}
            <div className={Styles.dropdownTable}>
              <div className={Styles.sectionHeader}>
                <h3 className="graphik-semibold f18 text-uppercase mb-3">Batting Lineup</h3>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>
                      <Heading
                        label="Pos"
                        customClasses="p-0 graphik-medium f14"
                        variant="heading4"
                      />
                    </th>
                    <th>
                      <Heading
                        label="Player"
                        customClasses="p-0 graphik-medium f14"
                        variant="heading4"
                      />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {team1BattingData.map((player, index) => (
                    <tr key={index}>
                      <td>
                        <Heading
                          label={player.pos}
                          customClasses="p-0 graphik-reg f14"
                          variant="heading4"
                        />
                      </td>
                      <td onClick={() => handleClick(player.playerId)} style={{ cursor: player.playerId ? 'pointer' : 'default' }}>
                        <Heading
                          label={player.player}
                          customClasses="p-0 graphik-reg f14"
                          variant="heading4"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Fielding Section */}
            <div className={Styles.dropdownTable} style={{ marginTop: '30px' }}>
              <div className={Styles.sectionHeader}>
                <h3 className="graphik-semibold f18 text-uppercase mb-3">Fielding</h3>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>
                      <Heading
                        label="Pos"
                        customClasses="p-0 graphik-medium f14"
                        variant="heading4"
                      />
                    </th>
                    <th>
                      <Heading
                        label="Player"
                        customClasses="p-0 graphik-medium f14"
                        variant="heading4"
                      />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {team1FieldingData.map((player, index) => (
                    <tr key={index}>
                      <td>
                        <Heading
                          label={player.pos}
                          customClasses="p-0 graphik-reg f14"
                          variant="heading4"
                        />
                      </td>
                      <td onClick={() => handleClick(player.playerId)} style={{ cursor: player.playerId ? 'pointer' : 'default' }}>
                        <Heading
                          label={player.player}
                          customClasses="p-0 graphik-reg f14"
                          variant="heading4"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Tab>
          
          <Tab eventKey="team2" title={
            <div className={Styles.InboxTaskNavigationMain}>
              <div className={Styles.InboxTaskNavigationName}>
                <Heading
                  label={teamRosterById?.data?.teamName?.split(" ").pop() || "Brewers"}
                  variant="heading4"
                  className="graphik-reg f16 mb-2"
                />
              </div>
            </div>
          }>
            {/* Batting Lineup Section */}
            <div className={Styles.dropdownTable}>
              <div className={Styles.sectionHeader}>
                <h3 className="graphik-semibold f18 text-uppercase mb-3">Batting Lineup</h3>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>
                      <Heading
                        label="Pos"
                        customClasses="p-0 graphik-medium f14"
                        variant="heading4"
                      />
                    </th>
                    <th>
                      <Heading
                        label="Player"
                        customClasses="p-0 graphik-medium f14"
                        variant="heading4"
                      />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {team2BattingData.map((player, index) => (
                    <tr key={index}>
                      <td>
                        <Heading
                          label={player.pos}
                          customClasses="p-0 graphik-reg f14"
                          variant="heading4"
                        />
                      </td>
                      <td onClick={() => handleClick(player.playerId)} style={{ cursor: player.playerId ? 'pointer' : 'default' }}>
                        <Heading
                          label={player.player}
                          customClasses="p-0 graphik-reg f14"
                          variant="heading4"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Fielding Section */}
            <div className={Styles.dropdownTable} style={{ marginTop: '30px' }}>
              <div className={Styles.sectionHeader}>
                <h3 className="graphik-semibold f18 text-uppercase mb-3">Fielding</h3>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>
                      <Heading
                        label="Pos"
                        customClasses="p-0 graphik-medium f14"
                        variant="heading4"
                      />
                    </th>
                    <th>
                      <Heading
                        label="Player"
                        customClasses="p-0 graphik-medium f14"
                        variant="heading4"
                      />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {team2FieldingData.map((player, index) => (
                    <tr key={index}>
                      <td>
                        <Heading
                          label={player.pos}
                          customClasses="p-0 graphik-reg f14"
                          variant="heading4"
                        />
                      </td>
                      <td onClick={() => handleClick(player.playerId)} style={{ cursor: player.playerId ? 'pointer' : 'default' }}>
                        <Heading
                          label={player.player}
                          customClasses="p-0 graphik-reg f14"
                          variant="heading4"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Tab>
        </Tabs>
      </div>
    </div>
  );
};

export default MLBTeamViewTable;
