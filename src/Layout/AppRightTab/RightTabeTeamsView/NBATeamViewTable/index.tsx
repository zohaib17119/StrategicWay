import { useEffect, useState } from 'react'
import { Col, Container, Row, Tab, Tabs } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import PlayersAndTeamAvatar from "src/components/common/PlayersAndTeamAvatar";
import Styles from './styles.module.scss'
import { useSports } from 'src/hooks/form/useSports';
import { useNavigate } from 'react-router-dom';
import SkeletonLoading from 'src/components/SkeletonLoading';
import PlayersAvatarLoader from 'src/components/SkeltonLoaders/PlayersAvatarLoader';
import VSTeams from '../VSTeams';
import { useAppSelector } from 'src/store';


const NBATeamViewTable = () => {
  const [key, setKey] = useState('wizards');
  const { getTeamRosterById,getTeamRoster,
    store: { teamRoster, teamRosterById, teamStats,opponnetTeamId },
  } = useSports(null);
  const [loadingWizards, setLoadingWizards] = useState(true);
  const [loadingHawks, setLoadingHawks] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();

  const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);

  useEffect(() => {
    if (teamRoster?.data?.players?.length) {
      setLoadingWizards(false);
    }
  }, [selectedSportsModule]);
  useEffect(() => {
    if (teamRosterById?.data?.players?.length) {
      setLoadingHawks(false);
    }
  }, [selectedSportsModule]);
  useEffect(() => {
    if (!loadingWizards && !loadingHawks) {
      setLoaded(true);
    }
  }, [loadingWizards, loadingHawks]);
  useEffect(()=>{
    getTeamRoster();
    getTeamRosterById(opponnetTeamId);
  },[opponnetTeamId])

  const team1Info = [
    {
      fisrtName: teamRoster?.data?.players?.[0]?.meta?.firstName ?? "--",
      lastName: teamRoster?.data?.players?.[0]?.meta?.lastName ?? "--",
      number: teamRoster?.data?.players?.[0]?.meta?.jersey ?? "--",
      position: teamRoster?.data?.players?.[0]?.meta?.position?.displayName ?? "--",
      imgSrc: teamRoster?.data?.players?.[0]?.meta?.headshot?.href ,
      id: teamRoster?.data?.players?.[0]?._id
    },
    {

      fisrtName: teamRoster?.data?.players?.[1]?.meta?.firstName ?? "--",
      lastName: teamRoster?.data?.players?.[1]?.meta?.lastName ?? "--",
      number: teamRoster?.data?.players?.[1]?.meta?.jersey ?? "--",
      position: teamRoster?.data?.players?.[1]?.meta?.position?.displayName ?? "--",
      imgSrc: teamRoster?.data?.players?.[1]?.meta?.headshot?.href ,
      id: teamRoster?.data?.players?.[1]?._id
    },
    {

      fisrtName: teamRoster?.data?.players?.[2]?.meta?.firstName ?? "--",
      lastName: teamRoster?.data?.players?.[2]?.meta?.lastName ?? "--",
      number: teamRoster?.data?.players?.[2]?.meta?.jersey ?? "--",
      position: teamRoster?.data?.players?.[2]?.meta?.position?.displayName ?? "--",
      imgSrc: teamRoster?.data?.players?.[2]?.meta?.headshot?.href ,
      id: teamRoster?.data?.players?.[2]?._id
    },
    {

      fisrtName: teamRoster?.data?.players?.[3]?.meta?.firstName ?? "--",
      lastName: teamRoster?.data?.players?.[3]?.meta?.lastName ?? "--",
      number: teamRoster?.data?.players?.[3]?.meta?.jersey ?? "--",
      position: teamRoster?.data?.players?.[3]?.meta?.position?.displayName ?? "--",
      imgSrc: teamRoster?.data?.players?.[3]?.meta?.headshot?.href ,
      id: teamRoster?.data?.players?.[3]?._id
    },
    {

      fisrtName: teamRoster?.data?.players?.[4]?.meta?.firstName ?? "--",
      lastName: teamRoster?.data?.players?.[4]?.meta?.lastName ?? "--",
      number: teamRoster?.data?.players?.[4]?.meta?.jersey ?? "--",
      position: teamRoster?.data?.players?.[4]?.meta?.position?.displayName ?? "--",
      imgSrc: teamRoster?.data?.players?.[4]?.meta?.headshot?.href ,
      id: teamRoster?.data?.players?.[4]?._id
    },
  ];
  const team2Info = [
    {
      fisrtName: teamRosterById?.data?.players?.[0]?.meta?.firstName ?? "--",
      lastName: teamRosterById?.data?.players?.[0]?.meta?.lastName ?? "--",
      number: teamRosterById?.data?.players?.[0]?.meta?.jersey ?? "--",
      position: teamRosterById?.data?.players?.[0]?.meta?.position?.displayName ?? "--",
      imgSrc: teamRosterById?.data?.players?.[0]?.meta?.headshot?.href ,
      id: teamRosterById?.data?.players?.[0]?._id
    },
    {

      fisrtName: teamRosterById?.data?.players?.[1]?.meta?.firstName ?? "--",
      lastName: teamRosterById?.data?.players?.[1]?.meta?.lastName ?? "--",
      number: teamRosterById?.data?.players?.[1]?.meta?.jersey ?? "--",
      position: teamRosterById?.data?.players?.[1]?.meta?.position?.displayName ?? "--",
      imgSrc: teamRosterById?.data?.players?.[1]?.meta?.headshot?.href ,
      id: teamRosterById?.data?.players?.[1]?._id
    },
    {

      fisrtName: teamRosterById?.data?.players?.[2]?.meta?.firstName ?? "--",
      lastName: teamRosterById?.data?.players?.[2]?.meta?.lastName ?? "--",
      number: teamRosterById?.data?.players?.[2]?.meta?.jersey ?? "--",
      position: teamRosterById?.data?.players?.[2]?.meta?.position?.displayName ?? "--",
      imgSrc: teamRosterById?.data?.players?.[2]?.meta?.headshot?.href ,
      id: teamRosterById?.data?.players?.[2]?._id
    },
    {

      fisrtName: teamRosterById?.data?.players?.[3]?.meta?.firstName ?? "--",
      lastName: teamRosterById?.data?.players?.[3]?.meta?.lastName ?? "--",
      number: teamRosterById?.data?.players?.[3]?.meta?.jersey ?? "--",
      position: teamRosterById?.data?.players?.[3]?.meta?.position?.displayName ?? "--",
      imgSrc: teamRosterById?.data?.players?.[3]?.meta?.headshot?.href ,
      id: teamRosterById?.data?.players?.[3]?._id
    },
    {

      fisrtName: teamRosterById?.data?.players?.[4]?.meta?.firstName ?? "--",
      lastName: teamRosterById?.data?.players?.[4]?.meta?.lastName ?? "--",
      number: teamRosterById?.data?.players?.[4]?.meta?.jersey ?? "--",
      position: teamRosterById?.data?.players?.[4]?.meta?.position?.displayName ?? "--",
      imgSrc: teamRosterById?.data?.players?.[4]?.meta?.headshot?.href ,
      id: teamRosterById?.data?.players?.[4]?._id
    },
  ];
  const teamsName = [
    {
      team1Name: teamRoster?.data?.teamName?.split(" ").pop() ?? "--",
      team2Name: teamRosterById?.data?.teamName?.split(" ").pop() ?? "--",
    }
  ];
  const handleClick = (id) => {
    navigate(`/roster/playerstats/${id}`);
  };
  const NBAteamsImage = [
    {
      team1: teamRoster?.data?.teamLogo?.[0]?.href,
      team2: teamRosterById?.data?.teamLogo?.[0]?.href,
      firstTeam: "View Roster",
      secondTeam: "View Roster",
    },
  ];
  return (
    <SkeletonLoading
      loaded={teamRoster.count > 0}
      loader={<PlayersAvatarLoader />}
    >
      <div>
        <VSTeams
            VSHeading="MatchUp"
            teamsInfo={NBAteamsImage}
            ShowVSAndUnderLine={true}
          />
        <Container>
          <Heading label="STARTING LINEUP" variant="heading4" />

          <Row className="my-4">
            <Col className='p-0'>
              <Heading
                label={`${teamsName?.[0]?.team1Name} Players`}
                variant="heading3"
                className="graphik-reg f15 mb-3"
              />
              <div>
                {team1Info.map((player, index) => (
                  <div key={index} className={`${Styles.RosterMatchBox} my-2`} onClick={() => handleClick(player?.id)}>
                    <PlayersAndTeamAvatar
                      image={player?.imgSrc}
                      name={player?.fisrtName}
                      size="medium-2"
                      varaint="round"
                      bgColor="blue"
                    />
                    <Heading
                      label={player?.fisrtName}
                      variant="heading3"
                      className="graphik-reg f14 mt-1 mb-2"
                    />
                  </div>
                ))}
              </div>
            </Col>
            <Col className='p-0'>
              <Heading
                label={`${teamsName?.[0]?.team2Name} Players`}
                variant="heading3"
                className="graphik-reg f15 mb-3"
              />{" "}
              <div>
                {team2Info.map((player, index) => (
                  <div key={index} className={`${Styles.RosterMatchBox} my-2`} onClick={() => handleClick(player?.id)}>
                    <PlayersAndTeamAvatar
                      image={player.imgSrc ?? null }
                      name={player.fisrtName ?? "N/A"}
                      size="medium-2"
                      varaint="round"
                      bgColor="red"
                    />
                    <Heading
                      label={player.fisrtName}
                      variant="heading3"
                      className="graphik-reg f14 mt-1 mb-2"
                    />
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
        <div>
          <Heading
            label="BENCH PLAYERS"
            variant="heading4"
          />

          <div className={`ratingPlayers-tabs ${Styles.InboxTaskTabMain} mt-2`}>
            <Tabs
              id="rating-tabs"
              activeKey={key}
              onSelect={(k) => setKey(k)}
            >
              <Tab eventKey="wizards" title={
                <div className={Styles.InboxTaskNavigationMain}>
                  <div className={Styles.InboxTaskNavigationName}>
                    <Heading
                      label={`${teamsName?.[0]?.team1Name} Players`}
                      variant="heading4"
                      className="graphik-reg f16 mb-2"
                    />
                  </div>
                </div>
              }>

                <Row>
                  { teamRoster?.data?.players && Array.isArray(teamRoster?.data?.players) ? (
                  teamRoster?.data?.players?.map((player, index) => (
                    <Col key={index} xs={6} md={3} className={`${Styles.RosterMatchBox} text-center mt-3 px-0`} onClick={() => handleClick(player?._id)}>
                      <PlayersAndTeamAvatar
                        image={player?.meta?.headshot?.href}
                        name={player?.meta?.firstName}
                        size="m-small-1"
                        varaint="round"
                        bgColor='blue'
                      />
                      <Heading
                        label={player?.meta?.firstName}
                        variant="heading3"
                        className="graphik-reg f10 mt-1 mb-2"
                      />
                    </Col>
                  ))
                ) : (
                  <div>No players available</div>
                )}
                </Row>

              </Tab>
              <Tab eventKey="hawks" title={
                <div className={Styles.InboxTaskNavigationMain}>
                  <div className={Styles.InboxTaskNavigationName}>
                    <Heading
                      label={`${teamsName?.[0]?.team2Name} Players`}
                      variant="heading4"
                      className="graphik-reg f16 mb-2"
                    />
                  </div>
                </div>
              }>

                <Row>
                  {teamRosterById?.data?.players && Array.isArray(teamRosterById?.data?.players) ? (
                    teamRosterById.data?.players.map((player, index) => (
                      <Col key={index} xs={6} md={3} className={`${Styles.RosterMatchBox} text-center mt-2 px-0`} onClick={() => handleClick(player?._id)}>
                        <PlayersAndTeamAvatar
                          image={player?.meta?.headshot?.href}
                          name={player?.meta?.firstName}
                          size="m-small-1"
                          varaint="round"
                          bgColor='red'
                        />
                        <Heading
                          label={player?.meta?.firstName}
                          variant="heading3"
                          className="graphik-reg f10 mt-1 mb-2"
                        />
                      </Col>
                    ))
                  ) : (
                    <div>No players available</div>
                  )}
                </Row>

              </Tab>
            </Tabs>
          </div>
        </div>
      </div>
    </SkeletonLoading>
  )
}

export default NBATeamViewTable