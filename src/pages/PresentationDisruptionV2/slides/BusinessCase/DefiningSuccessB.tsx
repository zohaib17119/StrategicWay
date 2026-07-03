import Styles from "./styles.module.scss"

const DefiningSuccessB = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.RiskAndB} ${Styles.DefiningSuccessB}`}>     
                <table>
                    <tr className={Styles.firstRow}>
                        <td>Success Indicators</td>
                        <td className={Styles.thirdCol}>Baseline vs Target</td>
                        <td className={Styles.thirdCol}>Measurement Plan</td>
                    </tr>
                    <tr>
                        <td>{Variables?.List_Of_KPIs}</td>
                        <td className={Styles.thirdCol}>{Variables?.Baseline_And_Target_Values}</td>
                        <td className={Styles.thirdCol}>{Variables?.KPI_Data_Sources_And_Cadence}</td>
                    </tr>
                    <tr>
                        <td>{Variables?.List_Of_KPIs}</td>
                        <td className={`${Styles.thirdCol}`}>{Variables?.Baseline_And_Target_Values}</td>
                        <td className={`${Styles.thirdCol}`}>{Variables?.KPI_Data_Sources_And_Cadence}</td>
                    </tr>
                    <tr className={Styles.borderRow}>
                        <td>{Variables?.List_Of_KPIs}</td>
                        <td className={Styles.thirdCol}>{Variables?.Baseline_And_Target_Values}</td>
                        <td className={Styles.thirdCol}>{Variables?.KPI_Data_Sources_And_Cadence}</td>
                    </tr>
                    <tr>
                        <td>{Variables?.List_Of_KPIs}</td>
                        <td className={`${Styles.thirdCol}`}>{Variables?.Baseline_And_Target_Values}</td>
                        <td className={`${Styles.thirdCol}`}>{Variables?.KPI_Data_Sources_And_Cadence}</td>
                    </tr>
                    <tr>
                        <td>{Variables?.List_Of_KPIs}</td>
                        <td className={Styles.thirdCol}>{Variables?.Baseline_And_Target_Values}</td>
                        <td className={Styles.thirdCol}>{Variables?.KPI_Data_Sources_And_Cadence}</td>
                    </tr>
                    <tr className={Styles.borderRow}>
                        <td>{Variables?.List_Of_KPIs}</td>
                        <td className={`${Styles.thirdCol}`}>{Variables?.Baseline_And_Target_Values}</td>
                        <td className={`${Styles.thirdCol}`}>{Variables?.KPI_Data_Sources_And_Cadence}</td>
                    </tr>
                </table>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default DefiningSuccessB;