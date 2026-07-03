import Styles from "./styles.module.scss"
const one = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/one.png"
const two = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/two.png"
const three = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/three.png"

const StrategicRecommendationsTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA} ${Styles.ComparableTradeTA} ${Styles.RiskAssessmentTA} ${Styles.TradingTeamTA} ${Styles.TradeScenarioTA} ${Styles.TradeScenarioOne} ${Styles.TradeScenarioTwoTA} ${Styles.StrategicRecommendationsTA}`}>
                <div className={`${Styles.bottomContainer} ${Styles.recommandContainer}`}>
                    <div className={`${Styles.contentWrap} ${Styles.contentWrapRight} w-100`}>
                        <h5> Recommended Scenario: <span className="graphik-reg">{Variables?.Best_Scenario}</span></h5>
                    </div>
                </div>
                <div className={Styles.topContainer}>
                    <h4>Key Actions:</h4>
                    <div className={Styles.bottomContainer}>
                        <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                            <ul>
                                <img src={one} alt="circle" />
                                <li className="text-center">{Variables?.Action_1}</li>
                            </ul>
                        </div>
                        <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                            <ul>
                                <img src={two} alt="circlea" />
                                <li className="text-center">{Variables?.Action_2}</li>
                            </ul>
                        </div>
                        <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                            <ul>
                                <img src={three} alt="circlea" />
                                <li className="text-center">{Variables?.Action_3}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.bottomContainer} ${Styles.midContainer}`}>
                    <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                        <ul>
                            <li>If {Variables?.Trading_Team} Wants Immediate Assets: Pursue Scenario {Variables?.Immediate_Scenario}</li>
                            <li>If {Variables?.Trading_Team} Wants Cap Flexibility: Pursue Scenario {Variables?.Flexibility_Scenario}</li>
                            <li>If {Variables?.Trading_Team} Wants Long-Term Picks: Pursue Scenario {Variables?.LongTerm_Scenario}</li>
                        </ul>
                    </div>
                </div>
                <div className={`${Styles.bottomContainer} ${Styles.bottomCont}`}>
                    <h2>Final Assessment:</h2>
                    <div className={`${Styles.contentWrap} ${Styles.contentWrapRight} w-100`}>
                        <ul>
                            <li>"{Variables?.Final_Assessment_Quote}"</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default StrategicRecommendationsTA;