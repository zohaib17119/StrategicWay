import Styles from "./styles.module.scss"

const AcquiringTeamTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA}`}>     
                <table>
                    <tr className={Styles.firstRow}>
                        <td className={Styles.thirdCol}>Player</td>
                        <td className={Styles.thirdCol}>Salary</td>
                        <td className={Styles.thirdCol}>Years Remaining</td>
                        <td className={Styles.thirdCol}>Expiring?</td>
                        <td className={Styles.thirdCol}>Trade Value</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Player_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Salary_P1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Years_P1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Expiring_P1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Value_P1}</td>
                    </tr>
                    <tr className={Styles.thirdRow}>
                        <td className={Styles.thirdCol}>{Variables?.Player_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Salary_P2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Years_P2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Expiring_P2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Value_P2}</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Player_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Salary_P3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Years_P3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Expiring_P3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Value_P3}</td>
                    </tr>
                </table>
                <table>
                    <tr className={Styles.firstRow}>
                        <td className={Styles.thirdCol}>Year</td>
                        <td className={Styles.thirdCol}>Round</td>
                        <td className={Styles.thirdCol}>Status</td>
                        <td className={Styles.thirdCol}>Estimated Value</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Draft_Pick_Year_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Round_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Pick_Status_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Pick_Value_1}</td>
                    </tr>
                    <tr className={Styles.thirdRow}>
                        <td className={Styles.thirdCol}>{Variables?.Draft_Pick_Year_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Round_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Pick_Status_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Pick_Value_2}</td>
                    </tr>
                </table>
                <div className={Styles.bottomContainer}>
                    <h2>Cap Situation:</h2>
                    <ul>
                        <li>Current Cap Space: <span>{Variables?.Cap_Space}</span></li>
                        <li>Luxury Tax Position: <span>{Variables?.Tax_Position}</span></li>
                        <li>Trade Exceptions: <span>{Variables?.Trade_Exceptions}</span></li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default AcquiringTeamTA;