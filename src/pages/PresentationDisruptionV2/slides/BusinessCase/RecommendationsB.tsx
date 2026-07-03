import Styles from "./styles.module.scss"

const RecommendationsB = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.RiskAndB} ${Styles.RecommendationsB}`}>     
                <table>
                    <tr className={Styles.firstRow}>
                        <td className={Styles.thirdCol}>Top Recommendations</td>
                        <td >Rationale Summary</td>
                        <td className={Styles.thirdCol}>Next Steps</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.List_Of_Actions}</td>
                        <td>{Variables?.Link_To_Insights_Strategy}</td>
                        <td className={Styles.thirdCol}>{Variables?.Execution_Steps}</td>
                    </tr>
                    <tr>
                        <td className={`${Styles.thirdCol}`}>{Variables?.List_Of_Actions}</td>
                        <td>{Variables?.Link_To_Insights_Strategy}</td>
                        <td className={`${Styles.thirdCol}`}>{Variables?.Execution_Steps}</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.List_Of_Actions}</td>
                        <td>{Variables?.Link_To_Insights_Strategy}</td>
                        <td className={Styles.thirdCol}>{Variables?.Execution_Steps}</td>
                    </tr>
                    <tr>
                        <td className={`${Styles.thirdCol}`}>{Variables?.List_Of_Actions}</td>
                        <td>{Variables?.Link_To_Insights_Strategy}</td>
                        <td className={`${Styles.thirdCol}`}>{Variables?.Execution_Steps}</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.List_Of_Actions}</td>
                        <td>{Variables?.Link_To_Insights_Strategy}</td>
                        <td className={Styles.thirdCol}>{Variables?.Execution_Steps}</td>
                    </tr>
                    <tr>
                        <td className={`${Styles.thirdCol}`}>{Variables?.List_Of_Actions}</td>
                        <td>{Variables?.Link_To_Insights_Strategy}</td>
                        <td className={`${Styles.thirdCol}`}>{Variables?.Execution_Steps}</td>
                    </tr>
                </table>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default RecommendationsB;