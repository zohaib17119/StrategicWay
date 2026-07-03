import Styles from "./styles.module.scss"

const ComparableTradeTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA} ${Styles.ComparableTradeTA}`}>     
                <table>
                    <tr className={Styles.firstRow}>
                        <td className={Styles.thirdCol}>Trade</td>
                        <td className={Styles.thirdCol}>Player</td>
                        <td className={Styles.thirdCol}>Acquiring Team Sent</td>
                        <td className={Styles.thirdCol}>Context</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Comp_Trade_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Comp_Player_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Comp_Package_1}</td>
                        <td className={Styles.thirdCol}>{Variables?.Comp_Context_1}</td>
                    </tr>
                    <tr className={Styles.thirdRow}>
                        <td className={Styles.thirdCol}>{Variables?.Comp_Trade_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Comp_Player_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Comp_Package_2}</td>
                        <td className={Styles.thirdCol}>{Variables?.Comp_Context_2}</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Comp_Trade_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Comp_Player_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Comp_Package_3}</td>
                        <td className={Styles.thirdCol}>{Variables?.Comp_Context_3}</td>
                    </tr>
                </table>
                <div className={Styles.bottomContainer}>
                    <div>
                        <h2>Key Takeaways:</h2>
                        <ul>
                            <li>{Variables?.Precedent_Insight_1}</li>
                            <li>{Variables?.Precedent_Insight_2}</li>
                            <li>{Variables?.Precedent_Insight_3}</li>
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

export default ComparableTradeTA;