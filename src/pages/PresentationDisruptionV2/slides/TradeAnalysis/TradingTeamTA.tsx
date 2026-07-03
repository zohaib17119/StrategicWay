import Styles from "./styles.module.scss"

const TradingTeamTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA} ${Styles.ComparableTradeTA} ${Styles.RiskAssessmentTA} ${Styles.TradingTeamTA}`}> 
                <div className={`${Styles.topContainer} border-0 p-0`}>
                        <ul>
                            <li>Record: {Variables?.Current_Record}</li>
                            <li>Playoff Position: {Variables?.Playoff_Standing}</li>
                            <li>Key Decision Makers: {Variables?.GM_Name}, {Variables?.Coach_Name}</li>
                        </ul>
                </div>    
                <table>
                    <tr className={Styles.firstRow}>
                        <td className={Styles.thirdCol}>Year</td>
                        <td className={Styles.thirdCol}>Status</td>
                        <td className={Styles.thirdCol}>Owed To</td>
                        <td className={Styles.thirdCol}>Protections</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Draft_Year_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Status_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Owed_To_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Protection_1}</td>
                    </tr>
                    <tr className={Styles.thirdRow}>
                        <td className={Styles.thirdCol}>{Variables?.Draft_Year_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Status_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Owed_To_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Protection_2}</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Draft_Year_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Status_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Owed_To_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Protection_3}</td>
                    </tr>
                </table>
                <div className={Styles.bottomContainer}>
                    <div className={Styles.contentWrap}>
                        <h2>Trade Motivations:</h2>
                        <ul>
                            <li>{Variables?.Motivation_1}</li>
                            <li>{Variables?.Motivation_1}</li>
                            <li>{Variables?.Motivation_1}</li>
                        </ul>
                    </div>
                    <div className={Styles.contentWrap}>
                        <h2>What They Need:</h2>
                        <ul>
                            <li>{Variables?.Need_1}</li>
                            <li>{Variables?.Need_2}</li>
                            <li>{Variables?.Need_3}</li>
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

export default TradingTeamTA;