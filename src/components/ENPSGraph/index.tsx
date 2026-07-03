// Styles
import SkeletonLoading from "../SkeletonLoading";
import DashboardSpeedoMeterLoader from "../SkeltonLoaders/DashboardSpeedoMeterLoader/DashboardSpeedoMeterLoader";
import "./index.scss";
import { CgCalendarToday } from "react-icons/cg";

const Bullet = ({ backgroundColor, size = "10px", }: { backgroundColor: string; size?: string; }) => {
    return (
        <div className="CirecleBullet"
            style={{
                 backgroundColor: `var(${backgroundColor})`,
                width: size,
                height: size,
                borderRadius: size,
                margin: "3px 0px 0px 8px",
            }}
        ></div>
    );
};

const ENpsMeter = (props: any) => {

    const hostname = window.location.hostname;
    const subdomain = hostname.split(".")[0] || hostname.split(":")[0];

    const arrowPosition = () => {
        if (props.value) return props.value * 1.45;
        return -2;
    }

    return (
        <section>
            <div className="speedometer__container__wrapper">
                <div className="Enps_one meter_label">
                    -100
                </div>
                <div className="Enps_two meter_label">
                    -50
                </div>
                <div className="Enps_three meter_label">
                    50
                </div>
                <div className="Enps_four meter_label">
                    100
                </div>
                <div className="speedometer__container">
                    <div className="speedometer__container__center__point"></div>
                    <div className="speedometer__container__center__wrapper">
                        <div style={{ transform: `rotate(${arrowPosition()}deg)` }} className="arrow_new_container">
                            <div className="arrow_new"></div>
                        </div>
                        <div className="epns_meter_value">
                            <h3 style={{ fontWeight: "600" }}>{props.value ? props.value : 0}</h3>
                            <h2>{subdomain == "tuskegee" ? 'NPS' : 'eNPS'}</h2>
                        </div>
                    </div>
                    <div className="circle-container">
                        <div className="quarter"></div>
                        <div className="quarter"></div>
                        <div className="quarter"></div>
                        <div className="quarter"></div>
                        <div className="meter_element_rect_left"></div>
                        <div className="meter_element_rect_right"></div>
                    </div>
                </div>
                <div className="cone_white_bottom"></div>
            </div>
        </section>
    );
};

const ENPSGraph = (props: any) => {
    const { detractor, eNpsScore, passive, promotor, AvgEnpsScore, detractorPercent, passivePercent, promotorPercent } = props?.value;

     const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const year = Number(e.target.value);
        props.setSpeedoMeterYear(year);
    };

    return (
        <>
            <SkeletonLoading
                loaded={props.status === "pending" ? false : true}
                loader={<DashboardSpeedoMeterLoader />}
            >
                <div >
                    <ENpsMeter value={eNpsScore} />
                    
                    <div className="text-center pb-5" >
                        <div className="input-wrapper">
                            <CgCalendarToday className="calendarIcon" />
                            <select
                                className="yearSelect borderLessInput m-auto"
                                value={props.SpeedoMeterYear}
                                onChange={handleChange}
                                >
                                {Array.from({ length: 5 }, (_, i) => {
                                    const year = new Date().getFullYear() - i;
                                    return (
                                    <option key={year} value={year}>
                                        {year} Season
                                    </option>
                                    );
                                })}
                            </select>
                        </div>

                    </div>
                    <ul className="d-flex flex-wrap justify-content-center justify-content-md-start gap-1">
                        <li className="dflexCenter align-items-start score ">
                            <Bullet backgroundColor={"--dark-secondary"} size="10px" />
                            <div className="BulletLabel">
                                <div className="scoreFontSize">{"DETRACTORS"}</div>
                                <div className="scoreFontSize">{detractorPercent ? detractorPercent : 0}%</div>
                                <div className="scoreFontSize">{detractor ? detractor : 0}</div>
                            </div>
                        </li>
                        <li className="dflexCenter align-items-start score ">
                            <Bullet backgroundColor={"--secondary"} size="10px" />
                            <div className="BulletLabel">
                                <div className="scoreFontSize">{"PASSIVES"}</div>
                                <div className="scoreFontSize">{passivePercent ? passivePercent : 0}%</div>
                                <div className="scoreFontSize">{passive ? passive : 0}</div>
                            </div>
                        </li>
                        <li className="dflexCenter align-items-start score ">
                            <Bullet backgroundColor={"--primary"} size="10px" />
                            <div className="BulletLabel">
                                <div className="scoreFontSize">{"PROMOTERS"}</div>
                                <div className="scoreFontSize">{promotorPercent ? promotorPercent : 0}%</div>
                                <div className="scoreFontSize">{promotor ? promotor : 0}</div>
                            </div>
                        </li>
                        <li className="dflexCenter align-items-start score ">
                            <Bullet backgroundColor={"--dark-blue"} size="10px" />
                            <div className="BulletLabel">
                                <div className="scoreFontSize">{"NET PROMOTER SCORE"}</div>
                                {/* <div className="scoreFontSize">{AvgEnpsScore ? AvgEnpsScore : 0}%</div> */}
                                <div className="scoreFontSize">{eNpsScore ? eNpsScore : 0}</div>
                            </div>
                        </li>
                    </ul>

                </div>
            </SkeletonLoading>
        </>
    );
};
export default ENPSGraph;