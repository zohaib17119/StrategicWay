import { backgroundColors } from "src/constants/synthesiaData";
import Styles from "./styles.module.scss"
const MonitoringDashboardSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.WeatherAndClimate} ${Styles.GapAnalysisSE} ${Styles.WhatMustSB}   ${Styles.thestretegic}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBoxfirst}`}>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--primary)'}}>
                                    Initiative 1
                                </h3>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--primary)'}}>
                                    Initiative 2
                                </h3>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--primary)'}}> 
                                    Initiative 3
                                </h3>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--primary)'}}>
                                    Initiative 4
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBoxleft}`} style={{width:'58.5%'}}>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Advising_Interventions}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Tool_Adoption}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Campaign_Response}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Faculty_Engagement}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBoxleft}`} style={{width:'25%'}}>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Status_Color}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Status_Color}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Status_Color}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Status_Color}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default MonitoringDashboardSE;