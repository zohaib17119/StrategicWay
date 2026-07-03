import Styles from "./styles.module.scss"
const targetplayer = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/targetplayer.png"
const ExecutiveSummaryTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA} ${Styles.ComparableTradeTA} ${Styles.RiskAssessmentTA} ${Styles.TradingTeamTA} ${Styles.TradeScenarioTA} ${Styles.ExecutiveSummaryTA}`}>     
                <div className={Styles.bottomContainer}>
                    <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                        <div className={Styles.contentWrapImg}>
                            <div>
                                <img src={targetplayer} alt="target player" />
                            </div>
                            <div>
                                <h2>Target Player: </h2>
                                <ul>
                                    <li>{Variables?.Target_Player}</li>
                                    <li>{Variables?.Position}, Age {Variables?.Age}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                        <h2>Current Contract: </h2>
                        <ul>
                            <li> {Variables?.Current_Salary} / {Variables?.Contract_Years_Remaining} years</li>
                        </ul>
                        <h2>Trade Complexity Rating:</h2>
                        <ul>
                            <li>{Variables?.Complexity_Rating} (Low/Medium/High)</li>
                        </ul>
                    </div>
                </div>
                <div className={`${Styles.bottomContainer} ${Styles.bottomContainerSingle}`}>
                    <div className={`${Styles.contentWrap} border-0`}>
                        <h2> Key Variables:</h2>
                        <ul>
                            <li>{Variables?.Trading_Team} Priority: {Variables?.Trading_Team_Priority}</li>
                            <li>{Variables?.Acquiring_Team} Assets: {Variables?.Key_Assets_Available} </li>
                            <li>Third-Party Facilitators: {Variables?.Potential_Third_Teams} </li>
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

export default ExecutiveSummaryTA;