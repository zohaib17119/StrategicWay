import { useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import Styles from './styles.module.scss';
import Heading from 'src/components/common/Heading';
import Stats from './Stats/Stats';
import Tendencies from './Tendencies/Tendencies';
import ShotChart from './ShotChart/ShotChart';
import PlayerInfo from '../PlayerStatsTabs/PlayerInfo/PlayerInfo';
import PlayersVidoesViewCard from 'src/pages/PlayersVidoesViewCard';
import RobiAnalyzePlayer from 'src/pages/Admin/AdminHome/Components/RobiAnalyze/RobiAnalyzePlayer';
import { useAppSelector } from 'src/store';
const favoriteFiles = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/meet user.png"


const PlayerStatsTabs = ({ sportsTeam,playerInfo, playerVideos}) => {
    const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);

    const [key, setKey] = useState('stats');
    return (

        <div className={`${Styles.ratingTabSection} mt-5`}>
            <div className="InboxTaskTabMain">
                <Tabs
                    id="rating-tabs"
                    activeKey={key}
                    onSelect={(k) => setKey(k)}
                >
                    <Tab eventKey="stats" title={
                        <div className={Styles.InboxTaskNavigationMain}>
                            <div className={Styles.InboxTaskNavigationName}>
                                <Heading
                                    label={"Stats"}
                                    variant="heading4"
                                    className="graphik-reg f16 mb-2"
                                />
                            </div>
                        </div>
                    }>
                        <div className="my-2">
                            <RobiAnalyzePlayer BtnText={''} sportsTeam={sportsTeam} data={playerInfo}/>
                        </div>
                        <PlayerInfo stats={playerInfo} />

                        <Stats sportsTeam={sportsTeam} sportsType={selectedSportsModule} data={playerInfo} />

                        
                    </Tab>
                    <Tab eventKey="tendencies" title={
                        <div className={Styles.InboxTaskNavigationMain}>
                            <div className={Styles.InboxTaskNavigationName}>
                                <Heading
                                    label={"Tendencies"}
                                    variant="heading4"
                                    className="graphik-reg f16 mb-2"
                                />
                            </div>
                        </div>
                    }>
                        <div className="my-2">
                            <RobiAnalyzePlayer BtnText={''} sportsTeam={sportsTeam} data={playerInfo} />
                        </div>
                        <PlayerInfo stats={playerInfo}  />
                        <Tendencies sportsTeam={sportsTeam} sportsType={selectedSportsModule}/>

                       
                    </Tab>
                    <Tab eventKey="videos" title={
                        <div className={Styles.InboxTaskNavigationMain}>
                            <div className={Styles.InboxTaskNavigationName}>
                                <Heading
                                    label={"Videos"}
                                    variant="heading4"
                                    className="graphik-reg f16 mb-2"
                                />
                            </div>
                        </div>
                    }>
                        <div className={Styles.addPaddingLeftVideos}>
                            <div className='mt-3'>
                                <Heading
                                    label={"Player Videos"}
                                    variant="heading4"
                                    className="graphik-medium f16"
                                />
                            </div>
                            <PlayersVidoesViewCard favoriteFiles={favoriteFiles} workspace_id={'666d6017faf58c3ef94305c9'} playerVideos={playerVideos} />
                        </div>
                      
                    </Tab>
                    {selectedSportsModule =="washington-wizards" || selectedSportsModule ==="minnesota-timberwolves" || selectedSportsModule =="la-clippers"
                        ? (<Tab eventKey="shotchart" title={
                            <div className={Styles.InboxTaskNavigationMain}>
                                <div className={Styles.InboxTaskNavigationName}>
                                    <Heading
                                        label={"Shot Chart"}
                                        variant="heading4"
                                        className="graphik-reg f16 mb-2"
                                    />
                                </div>
                            </div>
                        }>
                            <ShotChart Sport={selectedSportsModule} />
                    
                        </Tab>

                        ) : selectedSportsModule == 'atlanta-falcons'
                            ? null : selectedSportsModule == 'atlanta-braves' || selectedSportsModule === "philadelphia-phillies"
                                ? (

                                    <Tab eventKey="shotchart" title={
                                        <div className={Styles.InboxTaskNavigationMain}>
                                            <div className={Styles.InboxTaskNavigationName}>
                                                <Heading
                                                    label={"Hit Spray Chart"}
                                                    variant="heading4"
                                                    className="graphik-reg f16 mb-2"
                                                />
                                            </div>
                                        </div>
                                    }>
                                        <ShotChart Sport={selectedSportsModule} />
                                      
                                    </Tab>

                                ) : null}

                </Tabs>
            </div>
        </div>

    );
};

export default PlayerStatsTabs;