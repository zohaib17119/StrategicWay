import Styles from "./styles.module.scss"

const RiskAssessmentTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA} ${Styles.ComparableTradeTA} ${Styles.RiskAssessmentTA}`}>     
                <table>
                    <tr className={Styles.firstRow}>
                        <td className={Styles.thirdCol}>Risk Factor</td>
                        <td className={Styles.thirdCol}>Likelihood</td>
                        <td className={Styles.thirdCol}>Impact</td>
                        <td className={Styles.thirdCol}>Mitigation</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Risk_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Likelihood_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Impact_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Mitigation_1}</td>
                    </tr>
                    <tr className={Styles.thirdRow}>
                        <td className={Styles.thirdCol}>{Variables?.Risk_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Likelihood_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Impact_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Mitigation_2}</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Risk_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Likelihood_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Impact_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Mitigation_3}</td>
                    </tr>
                    <tr className={Styles.thirdRow}>
                        <td className={Styles.thirdCol}>{Variables?.Risk_4}</td>
                        <td className={Styles.thirdCol}>{Variables?.Likelihood_4}</td>
                        <td className={Styles.thirdCol}>{Variables?.Impact_4}</td>
                        <td className={Styles.thirdCol}>{Variables?.Mitigation_4}</td>
                    </tr>
                </table>
                <div className={Styles.bottomContainer}>
                    <div className={Styles.contentWrap}>
                        <h2>Overall Risk Rating:</h2>
                        <ul>
                            <li>{Variables?.Overall_Risk}/10</li>
                        </ul>
                    </div>
                    <div className={Styles.contentWrap}>
                        <h2>Key Risk Insight:</h2>
                        <ul>
                            <li>"{Variables?.Key_Risk_Quote}"</li>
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

export default RiskAssessmentTA;