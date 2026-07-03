import Styles from "./styles.module.scss"

const TimelineDecisionTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA} ${Styles.ComparableTradeTA} ${Styles.RiskAssessmentTA}`}>     
                <table>
                    <tr className={Styles.firstRow}>
                        <td className={Styles.thirdCol}>Dat</td>
                        <td className={Styles.thirdCol}>Event</td>
                        <td className={Styles.thirdCol}>Implication</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Date_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Event_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Implication_1}</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Date_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Event_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Implication_2}</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Date_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Event_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Implication_3}</td>
                    </tr>
                </table>
                <div className={`${Styles.bottomContainer} border-0 p-0 mt-4 `}>
                    <div className={Styles.contentWrap}>
                        <h2>Optimal Trade Windows:</h2>
                        <ul>
                            <li>{Variables?.Window_1}</li>
                            <li>{Variables?.Window_2}</li>
                        </ul>
                    </div>
                    <div className={Styles.contentWrap}>
                        <h2>Decision Dependencies:</h2>
                        <ul>
                            <li>{Variables?.Dependency_1}</li>
                            <li>{Variables?.Dependency_1}</li>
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

export default TimelineDecisionTA;