import Styles from "./styles.module.scss"

const SalaryCapTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA} ${Styles.ComparableTradeTA} ${Styles.RiskAssessmentTA} ${Styles.TradingTeamTA} ${Styles.TradeScenarioTA} ${Styles.SalaryCapTA}`}>     
                <div className={`${Styles.bottomContainer} ${Styles.topContainer}`}>
                    <div className={`${Styles.contentWrap} ${Styles.contentWrapRight} w-100`}>
                        <ul>
                            <li>Current CBA Trade Rules:</li>
                            <li>Teams over cap: Must match within 125% + $100K of outgoing salary</li>
                            <li>First Apron Teams: Additional restrictions on aggregating salaries</li>
                            <li>Second Apron Teams: Cannot aggregate salaries in trades</li>
                        </ul>
                    </div>
                </div>
                <div className={`${Styles.bottomContainer} ${Styles.bottomContainerBorder}`}>
                    <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                        <h2>Key Salary Thresholds ({Variables?.Current_Season}): </h2>
                        <ul>
                            <li>Salary Cap: ${Variables?.Salary_Cap}</li>
                            <li>Luxury Tax Line: ${Variables?.Tax_Line}</li>
                            <li>First Apron: ${Variables?.First_Apron}</li>
                            <li>Second Apron: ${Variables?.Second_Apron}</li>
                        </ul>
                        <h2>{Variables?.Acquiring_Team} Tax Status: </h2>
                        <ul>
                            <li>{Variables?.Tax_Status}</li>
                        </ul>
                    </div>
                    <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                        <h2>Matching Requirements for {Variables?.Target_Player}: </h2>
                        <ul>
                            <li> Outgoing Salary Required: {Variables?.Matching_Range}</li>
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

export default SalaryCapTA;