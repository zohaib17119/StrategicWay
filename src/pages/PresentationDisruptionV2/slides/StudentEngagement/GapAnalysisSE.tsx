import Styles from "./styles.module.scss"
const GapAnalysisSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.WeatherAndClimate} ${Styles.GapAnalysisSE} ${Styles.WhatMustSB}   ${Styles.thestretegic}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBoxfirst}`}>
                        <div className={Styles.top}>
                            <h3></h3>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h3 className={Styles.ChildBoxTitle} >
                                    Metric 1
                                </h3>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h3 className={Styles.ChildBoxTitle} >
                                    Metric 2
                                </h3>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h3 className={Styles.ChildBoxTitle}  > 
                                    Metric 3
                                </h3>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h3 className={Styles.ChildBoxTitle}  >
                                    Metric 4
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBoxleft}`}>
                        <div className={Styles.top}>
                            <h3>Current </h3>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Matric_1_Current}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Matric_2_Current}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Matric_3_Current}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Matric_4_Current}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBoxleft}`}>
                        <div className={Styles.top}>
                            <h3>Goal </h3>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Matric_1_Goal}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Matric_2_Goal}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Matric_3_Goal}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    <ul>
                                        <li>{Variables?.Matric_4_Goal}</li>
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
export default GapAnalysisSE;