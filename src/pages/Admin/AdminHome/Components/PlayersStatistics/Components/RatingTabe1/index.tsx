import { useState, useEffect } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import global from "src/global.module.scss";
import Styles from './styles.module.scss';
import PlayerRating from './PlayerRaitng';
const NflPlayer1 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nfl/nflplayer-1.png';
const NflPlayer2 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nfl/nflplayer-2.png';
const NflPlayer3 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nfl/nflplayer-3.png';
const NflPlayer4 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nfl/nflplayer-4.png';
const NflPlayer5 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nfl/nflplayer-5.png';
const NflPlayer6 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/sportsImages/nfl/nflplayer-6.png';
import Heading from 'src/components/common/Heading';
import { useSports } from 'src/hooks/form/useSports';
import { useAppSelector } from 'src/store';

const RatingTab = () => {
    const {getTeamLeaders, store: { teamLeaders } } = useSports(null);
    const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);
  
    const nbaLeaders = teamLeaders;
    useEffect(() => {
        getTeamLeaders()
    }, [selectedSportsModule])

    const NbaLeadData = {
        teamLeaderHeading: '2023-24 Team Leaders',
        tabs: {
            offense: [
                {
                    points: 'Points Per Game',
                    name: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.stats?.["Points Per Game"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.stats?.["Field Goal Percentage"] ?? "--",
                    image: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.headshot.href ?? "",
                    pointType: 'MIN',
                    pointValue: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.stats?.["Minutes Per Game"] ?? "--",
                    pointType2: 'FG%',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.stats?.["Field Goal Percentage"] ?? "--",
                    sports: 'NBA',
                },
                {
                    points: 'Assists Per Game',
                    name: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Assists Per Game"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Field Goal Percentage"],
                    image: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.headshot?.href ?? "--",
                    pointType: 'PPG',
                    pointValue: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Points Per Game"] ?? "--",
                    pointType2: 'TO',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Turnovers Per Game"]  ?? "--",
                    sports: 'NBA',
                },
                {
                    points: 'Field Goal Percentage',
                    name: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.stats?.["Field Goal Percentage"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.stats?.["Field Goal Percentage"],
                    image: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.headshot?.href ?? "--",
                    pointType: 'MIN',
                    pointValue: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.stats?.["Minutes Per Game"] ?? "--",
                    pointType2: 'PPG',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Points Per Game"]  ?? "--",
                    sports: 'NBA',
                }
            ],
            defense: [
                {
                    points: 'Field Goal Percentage',
                    name: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.stats?.["Field Goal Percentage"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.stats?.["Field Goal Percentage"],
                    image: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.headshot?.href ?? "--",
                    pointType: 'DRPG',
                    pointValue: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.stats?.["Defensive Rebounds Per Game"] ?? "--",
                    pointType2: 'ORPG',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Offensive Rebounds Per Game"]  ?? "--",
                    sports: 'NBA',
                },
                {
                    points: 'Assists Per Game',
                    name: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Assists Per Game"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Field Goal Percentage"],
                    image: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.headshot?.href ?? "--",
                    pointType: 'MIN',
                    pointValue: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Minutes Per Game"] ?? "--",
                    pointType2: 'TO',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Turnovers Per Game"]  ?? "--",
                    sports: 'NBA',
                },
                {
                    points: 'Points Per Game',
                    name: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.stats?.["Points Per Game"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.stats?.["Field Goal Percentage"] ?? "--",
                    image: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.headshot.href ?? "",
                    pointType: 'STL',
                    pointValue: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.stats?.["Steals Per Game"] ?? "--",
                    pointType2: 'REB',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.stats?.["Rebounds Per Game"] ?? "--",
                    sports: 'NBA',
                },
               
                
            ],
        },
    };
    
    const NflLeadData = {
        teamLeaderHeading: '2023-24 Team Leaders',
        tabs: {
            offense: [
                {
                    points: 'Passing Yards',
                    name: 'Taylor Heinicke',
                    number: 'RB #22',
                    averageGoal: '890 ',
                    fgPercentage: '80.2',
                    image: NflPlayer1,
                    pointType : 'YDS',
                    sports:'NFL',
                },
                {
                    points: 'Rushing Yards',
                    name: 'Bijan Robinson',
                    number: 'SF #23',
                    averageGoal: '976 ',
                    fgPercentage: '46.3',
                    image: NflPlayer2,
                    pointType : 'RYDS',
                    sports:'NFL',
                },
                {
                    points: 'Rushing Touchdowns',
                    name: 'Tyler Allgeier',
                    number: 'SF #23',
                    averageGoal: '4 ',
                    fgPercentage: '46.3',
                    image: NflPlayer3,
                    pointType : 'RTD',
                    sports:'NFL',
                },
            ],
            defense: [
                {
                    points: 'Punt Return Yards',
                    name: 'Dee Alford',
                    number: 'SF #23',
                    averageGoal: '160 ',
                    fgPercentage: '46.3',
                    image:NflPlayer4,
                    pointType : 'P-RET YDS',
                    sports:'NFL',
                },
                {
                    points: 'Defensive Tackles',
                    name: 'Jessie Bates III',
                    number: 'LB #50',
                    averageGoal: '132 ',
                    fgPercentage: '75.3',
                    image: NflPlayer5,
                    pointType : 'TCKL',
                    sports:'NFL',
                },
                
                {
                    points: 'Sacks',
                    name: 'Calais Campbell',
                    number: 'SF #23',
                    averageGoal: '6.5 ',
                    fgPercentage: '46.3',
                    image: NflPlayer6,
                    pointType : 'SCK',
                    sports:'NFL',
                    
                },
            ],
        },
    };
    
    const MlbLeadData = {
        teamLeaderHeading: '2023-24 Team Leaders',
        tabs: {
            batting: [
                {
                    points: 'Batting Average',
                    name: teamLeaders?.data?.leaders?.offensive?.['Batting Average']?.name ?? '--',
                    number: `1B #${teamLeaders?.data?.leaders?.offensive?.['Batting Average']?.jersey ?? '--'}`,
                    averageGoal: teamLeaders?.data?.leaders?.offensive?.['Batting Average']?.stats?.['Batting Average'] ?? '--',
                    fgPercentage: teamLeaders?.data?.leaders?.offensive?.['Batting Average']?.stats?.['Batting Average'] ?? '--',
                    image: teamLeaders?.data?.leaders?.offensive?.['Batting Average']?.headshot?.href ?? '',
                    pointType: 'AVG',
                    sports:'MLB',
                },
                {
                    points: 'Home Runs',
                    name: teamLeaders?.data?.leaders?.offensive?.['Home Runs']?.name ?? '--',
                    number: `1B #${teamLeaders?.data?.leaders?.offensive?.['Home Runs']?.jersey ?? '--'}`,
                    averageGoal: teamLeaders?.data?.leaders?.offensive?.['Home Runs']?.stats?.['Home Runs'] ?? '--',
                    fgPercentage: teamLeaders?.data?.leaders?.offensive?.['Home Runs']?.stats?.['Home Runs'] ?? '--',
                    image: teamLeaders?.data?.leaders?.offensive?.['Home Runs']?.headshot?.href ?? '',
                    pointType: 'HR',
                    sports:'MLB',
                },
                {
                    points: 'Runs Batted In',
                    name: teamLeaders?.data?.leaders?.offensive?.['Runs Batted In']?.name ?? '--',
                    number: `1B #${teamLeaders?.data?.leaders?.offensive?.['Runs Batted In']?.jersey ?? '--'}`,
                    averageGoal: teamLeaders?.data?.leaders?.offensive?.['Runs Batted In']?.stats?.['Runs Batted In'] ?? '--',
                    fgPercentage: teamLeaders?.data?.leaders?.offensive?.['Runs Batted In']?.stats?.['Runs Batted In'] ?? '--',
                    image: teamLeaders?.data?.leaders?.offensive?.['Runs Batted In']?.headshot?.href ?? '',
                    pointType: 'RBI',
                    sports:'MLB',
                },
            ],
            pitching: [
                {
                    points: 'Wins',
                    name: teamLeaders?.data?.leaders?.defensive?.['Wins']?.name ?? '--',
                    number: `SS #${teamLeaders?.data?.leaders?.defensive?.['Wins']?.jersey ?? '--'}`,
                    averageGoal: teamLeaders?.data?.leaders?.defensive?.['Wins']?.stats?.['Wins'] ?? '--',
                    fgPercentage: teamLeaders?.data?.leaders?.defensive?.['Wins']?.stats?.['Wins'] ?? '--',
                    image: teamLeaders?.data?.leaders?.defensive?.['Wins']?.headshot?.href ?? '',
                    pointType: 'W',
                    sports:'MLB',
                },
                {
                    points: 'Saves',
                    name: teamLeaders?.data?.leaders?.defensive?.['Saves']?.name ?? '--',
                    number: `SS #${teamLeaders?.data?.leaders?.defensive?.['Saves']?.jersey ?? '--'}`,
                    averageGoal: teamLeaders?.data?.leaders?.defensive?.['Saves']?.stats?.['Saves'] ?? '--',
                    fgPercentage: teamLeaders?.data?.leaders?.defensive?.['Saves']?.stats?.['Saves'] ?? '--',
                    image: teamLeaders?.data?.leaders?.defensive?.['Saves']?.headshot?.href ?? '',
                    pointType: 'SV',
                    sports:'MLB',
                },
                {
                    points: 'Earned Run Average',
                    name: teamLeaders?.data?.leaders?.defensive?.['Earned Run Average']?.name ?? '--',
                    number: `SS #${teamLeaders?.data?.leaders?.defensive?.['Earned Run Average']?.jersey ?? '--'}`,
                    averageGoal: teamLeaders?.data?.leaders?.defensive?.['Earned Run Average']?.stats?.['Earned Run Average'] ?? '--',
                    fgPercentage: teamLeaders?.data?.leaders?.defensive?.['Earned Run Average']?.stats?.['Earned Run Average'] ?? '--',
                    image: teamLeaders?.data?.leaders?.defensive?.['Earned Run Average']?.headshot?.href ?? '',
                    pointType: 'ERA',
                    sports:'MLB',
                },
            ],
        },
    };

    const NbaClippersLeadData = {
        teamLeaderHeading: '2023-24 Team Leaders',
        tabs: {
            offense: [
                {
                    points: 'Points Per Game',
                    name: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.stats?.["Points Per Game"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.stats?.["Field Goal Percentage"] ?? "--",
                    image: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.headshot.href ?? "",
                    pointType: 'MIN',
                    pointValue: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.stats?.["Minutes Per Game"] ?? "--",
                    pointType2: 'FG%',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.stats?.["Field Goal Percentage"] ?? "--",
                    sports: 'NBA',
                },
                {
                    points: 'Assists Per Game',
                    name: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Assists Per Game"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Field Goal Percentage"],
                    image: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.headshot?.href ?? "--",
                    pointType: 'PPG',
                    pointValue: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Points Per Game"] ?? "--",
                    pointType2: 'TO',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Turnovers Per Game"]  ?? "--",
                    sports: 'NBA',
                },
                {
                    points: 'Field Goal Percentage',
                    name: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.stats?.["Field Goal Percentage"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.stats?.["Field Goal Percentage"],
                    image: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.headshot?.href ?? "--",
                    pointType: 'MIN',
                    pointValue: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.stats?.["Minutes Per Game"] ?? "--",
                    pointType2: 'PPG',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Points Per Game"]  ?? "--",
                    sports: 'NBA',
                }
            ],
            defense: [
                {
                    points: 'Field Goal Percentage',
                    name: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.stats?.["Field Goal Percentage"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.stats?.["Field Goal Percentage"],
                    image: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.headshot?.href ?? "--",
                    pointType: 'DRPG',
                    pointValue: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.stats?.["Defensive Rebounds Per Game"] ?? "--",
                    pointType2: 'ORPG',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Offensive Rebounds Per Game"]  ?? "--",
                    sports: 'NBA',
                },
                {
                    points: 'Assists Per Game',
                    name: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Assists Per Game"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Field Goal Percentage"],
                    image: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.headshot?.href ?? "--",
                    pointType: 'MIN',
                    pointValue: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Minutes Per Game"] ?? "--",
                    pointType2: 'TO',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Turnovers Per Game"]  ?? "--",
                    sports: 'NBA',
                },
                {
                    points: 'Points Per Game',
                    name: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.stats?.["Points Per Game"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.stats?.["Field Goal Percentage"] ?? "--",
                    image: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.headshot.href ?? "",
                    pointType: 'STL',
                    pointValue: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.stats?.["Steals Per Game"] ?? "--",
                    pointType2: 'REB',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.stats?.["Rebounds Per Game"] ?? "--",
                    sports: 'NBA',
                },
               
                
            ],
        },
    };
    const NbaHawksLeadData = {
        teamLeaderHeading: '2023-24 Team Leaders',
        tabs: {
            offense: [
                {
                    points: 'Points Per Game',
                    name: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.stats?.["Points Per Game"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.stats?.["Field Goal Percentage"] ?? "--",
                    image: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.headshot.href ?? "",
                    pointType: 'MIN',
                    pointValue: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.stats?.["Minutes Per Game"] ?? "--",
                    pointType2: 'FG%',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.offensive?.["Points Per Game"]?.stats?.["Field Goal Percentage"] ?? "--",
                    sports: 'NBA',
                },
                {
                    points: 'Assists Per Game',
                    name: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Assists Per Game"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Field Goal Percentage"] ?? "--",
                    image: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.headshot.href ?? "",
                    pointType: 'MIN',
                    pointValue: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Minutes Per Game"] ?? "--",
                    pointType2: 'FG%',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Field Goal Percentage"] ?? "--",
                    sports: 'NBA',
                },
                {
                    points: 'Field Goal Percentage',
                    name: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.stats?.["Field Goal Percentage"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.stats?.["Field Goal Percentage"],
                    image: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.headshot.href ?? "",
                    pointType: 'MIN',
                    pointValue: nbaLeaders?.data?.leaders?.offensive?.["Field Goal Percentage"]?.stats?.["Minutes Per Game"] ?? "--",
                    pointType2: 'PPG',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.offensive?.["Assists Per Game"]?.stats?.["Points Per Game"]  ?? "--",
                    sports: 'NBA',
                }
            ],
            defense: [
                {
                    points: 'Field Goal Percentage',
                    name: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.stats?.["Field Goal Percentage"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.stats?.["Field Goal Percentage"],
                    image: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.headshot.href ?? "",
                    pointType: 'DRPG',
                    pointValue: nbaLeaders?.data?.leaders?.defensive?.["Field Goal Percentage"]?.stats?.["Defensive Rebounds Per Game"] ?? "--",
                    pointType2: 'ORPG',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Offensive Rebounds Per Game"]  ?? "--",
                    sports: 'NBA',
                },
                {
                    points: 'Assists Per Game',
                    name: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Assists Per Game"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Field Goal Percentage"] ?? "--",
                    image: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.headshot.href ?? "",
                    pointType: 'MIN',
                    pointValue: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Minutes Per Game"] ?? "--",
                    pointType2: 'TO',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.defensive?.["Assists Per Game"]?.stats?.["Turnovers Per Game"] ?? "--",
                    sports: 'NBA',
                },
                {
                    points: 'Points Per Game',
                    name: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.name ?? "--",
                    number: `C #${nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.jersey ?? "--"}`,
                    averageGoal: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.stats?.["Points Per Game"] ?? "--",
                    fgPercentage: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.stats?.["Field Goal Percentage"] ?? "--",
                    image: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.headshot.href ?? "",
                    pointType: 'STL',
                    pointValue: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.stats?.["Steals Per Game"] ?? "--",
                    pointType2: 'REB',
                    pointTypeValue2: nbaLeaders?.data?.leaders?.defensive?.["Points Per Game"]?.stats?.["Rebounds Per Game"] ?? "--",
                    sports: 'NBA',
                },
               
                
            ],
        },
    };
    const moduleToDataMap = {
        'washington-wizards': NbaLeadData,
        'minnesota-timberwolves': NbaLeadData,
        'atlanta-falcons': NflLeadData,
        'atlanta-braves': MlbLeadData,
        'philadelphia-phillies': MlbLeadData,
        'la-clippers': NbaClippersLeadData,
        'atlanta-hawks': NbaHawksLeadData,
    };
    const selectedData = moduleToDataMap[selectedSportsModule];
 
    const initialTabKey = selectedData ? Object.keys(selectedData.tabs)[0] : '';
    const [key, setKey] = useState(initialTabKey);
    
    useEffect(() => {
       }, [selectedSportsModule])

    useEffect(() => {
        if (initialTabKey) {
            setKey(initialTabKey);
        }
    }, [initialTabKey]);

    if (!selectedData) {
        return null; 
    }
    
    return (
        <div className={`${global.cardboxshadowqa} rating-tab-section`}>
            <div className={Styles.teamHeading}>
                <Heading
                    label={selectedData.teamLeaderHeading}
                    variant="heading4"
                    className="graphik-medium f18 mt-0"
                />
            </div>
            <div className={`ratingPlayers-tabs ${Styles.InboxTaskTabMain}`}>
                <Tabs
                    id="rating-tabs"
                    activeKey={key}
                    onSelect={(k) => setKey(k)}
                    className={Styles.TabHeader}
                >
                    {Object.keys(selectedData.tabs).map(tabKey => (
                        <Tab eventKey={tabKey}  title={
                            <div className={Styles.InboxTaskNavigationMain} >
                                <div className={Styles.InboxTaskNavigationName} >
                                    <Heading
                                        label={tabKey.charAt(0).toUpperCase() + tabKey.slice(1)}
                                        variant="heading4"
                                        className="graphik-reg f16 mb-2"
                                    />
                                </div>
                            </div>
                        } key={tabKey}>
                            {selectedData.tabs[tabKey].map((player, index) => (
                                <PlayerRating key={index} player={player} />
                            ))}
                        </Tab>
                    ))}
                </Tabs>
            </div>
        </div>
    );
};

export default RatingTab;
