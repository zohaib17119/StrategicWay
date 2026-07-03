import Styles from "./styles.module.scss"

const TradeScenarioTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA} ${Styles.ComparableTradeTA} ${Styles.RiskAssessmentTA} ${Styles.TradingTeamTA} ${Styles.TradeScenarioTA}`}>     
                <table>
                    <tr className={Styles.firstRow}>
                        <td className={Styles.thirdCol}>{Variables?.Trading_Team} Receives</td>
                        <td className={Styles.thirdCol}>Salary</td>
                        <td className={Styles.thirdCol}>Expiring?</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Expiring_Player_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Exp_Salary_1}</td>
                        <td className={Styles.thirdCol}>Yes</td>
                    </tr>
                    <tr className={Styles.thirdRow}>
                        <td className={Styles.thirdCol}>{Variables?.Expiring_Player_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Exp_Salary_1}</td>
                        <td className={Styles.thirdCol}>Yes</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Future_Pick}</td>
                        <td className={Styles.thirdCol}>N/A</td>
                        <td className={Styles.thirdCol}>{Variables?.Pick_Year}</td>
                    </tr>
                </table>
                <div className={Styles.bottomContainer}>
                    <div className={`${Styles.contentWrap} ${Styles.contentWrapLeft}`}>
                        <h2>Cap Relief Calculation:</h2>
                        <ul>
                            <li>Current {Variables?.Target_Player} Cap Hit: {Variables?.Current_Hit}</li>
                            <li>Post-Trade Cap Space (Next Season): {Variables?.Future_Space}</li>
                            <li>Net Flexibility Gain: {Variables?.Flexibility_Gain}</li>
                        </ul>
                    </div>
                    <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                        <h2>Why This Works for {Variables?.Trading_Team}:</h2>
                        <ul>
                            <li>{Variables?.Expiring_Benefit_1}</li>
                            <li>{Variables?.Expiring_Benefit_2}</li>
                        </ul>
                    </div>
                </div>
                <div className={`${Styles.bottomContainer} ${Styles.bottomContainerSingle}`}>
                    <div className={Styles.contentWrap}>
                        <h2>{Variables?.Acquiring_Team} Considerations:</h2>
                        <ul>
                            <li>{Variables?.Acquiring_Consideration_1}</li>
                            <li>{Variables?.Acquiring_Consideration_1}</li>
                        </ul>
                    </div>
                </div>
                <div className={`${Styles.bottomContainer} border-0 p-0`}>
                    <h2> Feasibility Score: <span className="graphik-reg">{Variables?.Feasibility_3}/10</span></h2>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default TradeScenarioTA;