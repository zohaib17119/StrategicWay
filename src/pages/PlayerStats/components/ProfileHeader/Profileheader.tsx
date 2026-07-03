import { Row, Col } from 'react-bootstrap';
import Heading from 'src/components/common/Heading';
import styles from '../styles.module.scss';
import { useNavigate } from 'react-router-dom';
const nba1 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/playersImages/nba-(2).png";
const player1 = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/sports/playersImages/Rectangle-13094.png";

import Button from "src/components/common/Button";
import { IoArrowBack } from 'react-icons/io5';
import { useAppSelector } from 'src/store';

const playerNBA = [
    {
        firstName: "Tristan",
        lastName: "Vukcevic",
        number: '18',
        position: "Forward",
        imgSrc: nba1,
    },
];
const playerNFL = [
    {
        firstName: "Kirk",
        lastName: "Cousins",
        number: '18',
        position: "Quarterback",
        imgSrc: player1,
    },
];

const Profileheader = ({ playerHeaderInfo }) => {
    const navigate = useNavigate();

    const selectedSportsModule = useAppSelector((state) => state.auth.selectedSportsModule);
    const selectedSports = useAppSelector((state) => state.auth.selectedSports);
    let player =
        selectedSportsModule === 'atlanta-braves' || selectedSportsModule === "philadelphia-phillies"
            ? playerHeaderInfo?.data?.meta?.stats?.categories[0]?.stats
            : selectedSportsModule === "washington-wizards" || selectedSportsModule === 'minnesota-timberwolves' || selectedSportsModule === "la-clippers"
                ? playerNBA
                : selectedSportsModule === 'atlanta-falcons'
                    ? playerNFL
                    : null;
console.log("player", player)
    return (
        <>
            {selectedSportsModule === "washington-wizards" || selectedSportsModule === 'minnesota-timberwolves' || selectedSportsModule === 'atlanta-falcons' || selectedSportsModule === "la-clippers" ? (
                <Row className='align-items-center'>
                    <Col md={12} className="mb-2">
                        <Button
                            variant="transparent"
                            label="Back to Previous"
                            icon={<IoArrowBack />}
                            onClick={() => navigate(-1)}
                            iconLocation="before"
                        />
                    </Col>
                    <Col sm={3}>
                        <div className={styles.playerImg}>
                            <img
                                src={playerHeaderInfo?.data?.meta?.headshot?.href}
                                alt={playerHeaderInfo?.data?.meta?.firstName}
                                className={styles.playerImage}
                            />
                        </div>
                    </Col>
                    <Col sm={9}>
                        <div className={styles.playerInfoDiv}>
                            <Heading
                                label={`${playerHeaderInfo?.data?.meta?.firstName} ${playerHeaderInfo?.data?.meta?.lastName}` || "N/A"}
                                variant="heading1"
                                className="graphik-medium f40"
                            />
                            <Heading
                                label={playerHeaderInfo?.data?.meta?.position?.displayName ?? "N/A"}
                                variant="heading3"
                                className="graphik-medium f18"
                            />
                        </div>
                    </Col>
                </Row>
            ) : (
                <Row className='align-items-center'>
                    <Col md={12} className="mb-2">
                        <Button
                            variant="transparent"
                            label="Back to Previous"
                            icon={<IoArrowBack />}
                            onClick={() => navigate(-1)}
                            iconLocation="before"
                        />
                    </Col>
                    <Col sm={3}>
                        <div className={styles.playerImg}>
                             <img
                                src={selectedSports === "mlb" ? playerHeaderInfo?.data?.meta?.profile?.headshot?.href : playerHeaderInfo?.data?.meta?.headshot?.href}
                                alt={playerHeaderInfo?.data?.meta?.firstName}
                                className={styles.playerImage}
                            />
                        </div>
                    </Col>
                    <Col sm={4}>
                        <div className={styles.playerInfoDiv}>


                            <Heading
                                label={`${playerHeaderInfo?.data?.meta?.profile?.fullName}` || "N/A"}
                                variant="heading1"
                                className="graphik-medium f40"
                            />
                            <Heading
                                label={`${playerHeaderInfo?.data?.meta?.profile?.position?.displayName}` || "N/A"}
                                variant="heading3"
                                className="graphik-medium f18"
                            />
                        </div>
                    </Col>
                    <Col sm={5} >
                        {selectedSportsModule === 'atlanta-braves' || selectedSportsModule === "philadelphia-phillies" && (
                            <div className={styles.shortStats}>
                                <div className={styles.statHeader}>
                                    <Heading
                                        label={`2024 Season stats`}
                                        variant="heading4"
                                        className="graphik-medium f18 c-white text-center"
                                    />
                                </div>
                                <div className={styles.statsData}>
                                    <div className={styles.dataItem}>
                                        <Heading
                                            label={"AVG"}
                                            variant="heading4"
                                            className="graphik-medium f18 text-center c-gray"
                                        />
                                        <Heading
                                            label={`${player?.[36]?.displayValue || "N/A"}`}
                                            variant="heading2"
                                            className="graphik-medium f32 text-center"
                                        />
                                    </div>
                                    <div className={styles.dataItem}>
                                        <Heading
                                            label={"HR"}
                                            variant="heading4"
                                            className="graphik-medium f18 text-center c-gray"
                                        />
                                        <Heading
                                            label={`${player?.[15]?.displayValue || "N/A"}`}
                                            variant="heading2"
                                            className="graphik-medium f32 text-center"
                                        />
                                    </div>
                                    <div className={styles.dataItem}>
                                        <Heading
                                            label={"RBI"}
                                            variant="heading4"
                                            className="graphik-medium f18 text-center c-gray"
                                        />
                                        <Heading
                                            label={`${player?.[5]?.displayValue || "N/A"}`}
                                            variant="heading2"
                                            className="graphik-medium f32 text-center"
                                        />
                                    </div>
                                    
                                </div>
                            </div>
                        )}
                    </Col>
                </Row>
            )}
        </>
    );
};

export default Profileheader;