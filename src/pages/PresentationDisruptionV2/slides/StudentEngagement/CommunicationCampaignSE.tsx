import Styles from "./styles.module.scss"
const CommunicationCampaignSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.WeatherAndClimate} ${Styles.GapAnalysisSE} ${Styles.CommunicationCampaignSE} ${Styles.WhatMustSB}   ${Styles.thestretegic}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBoxfirst}`}>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h3 className={Styles.ChildBoxTitle} >
                                    Top Performing Channel: {Variables?.Top_Performing_Channel}
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBoxleft}`}>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    Open Rate
                                    <ul>
                                        <li>{Variables?.Open_Rate}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    Click or Action Rate
                                    <ul>
                                        <li>{Variables?.Click_or_Action_Rate}</li>
                                    </ul>
                                </h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                                <h4>
                                    Improvement Idea
                                    <ul>
                                        <li>{Variables?.Improvement_Idea}</li>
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
export default CommunicationCampaignSE;