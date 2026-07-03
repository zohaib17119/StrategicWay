import Styles from "./styles.module.scss"

const RiskAndB = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.RiskAndB}`}>     
                <table>
                    <tr className={Styles.firstRow}>
                        <td></td>
                        <td className={Styles.secondCol}>Risks</td>
                        <td className={Styles.secondCol}>Impact</td>
                        <td>Potential mitigations</td>
                    </tr>
                    <tr>
                        <td className={Styles.firstcol} rowSpan={3}>{Variables?.Option_One_Name}</td>
                        <td className={Styles.secondCol}>{Variables?.Risk_1}</td>
                        <td className={Styles.secondCol}>{Variables?.Impact_Assessment}</td>
                        <td>{Variables?.Risk_Mitigation_Summary}</td>
                    </tr>
                    <tr>
                        <td className={`${Styles.bgGray} ${Styles.secondCol}`}>{Variables?.Risk_2}</td>
                        <td className={`${Styles.bgGray} ${Styles.secondCol}`}>{Variables?.Impact_Assessment}</td>
                        <td className={Styles.bgGray}>{Variables?.Risk_Mitigation_Summary}</td>
                    </tr>
                    <tr className={Styles.borderRow}>
                        <td className={Styles.secondCol}>{Variables?.Risk_3}</td>
                        <td className={Styles.secondCol}>{Variables?.Impact_Assessment}</td>
                        <td>{Variables?.Risk_Mitigation_Summary}</td>
                    </tr>
                    <tr>
                        <td className={`${Styles.bgGray} ${Styles.firstcol}`}  rowSpan={3}>{Variables?.Option_Two_Name}</td>
                        <td className={`${Styles.bgGray} ${Styles.secondCol}`}>{Variables?.Risk_1}</td>
                        <td className={`${Styles.bgGray} ${Styles.secondCol}`}>{Variables?.Impact_Assessment}</td>
                        <td className={Styles.bgGray}>{Variables?.Risk_Mitigation_Summary}</td>
                    </tr>
                    <tr>
                        <td className={Styles.secondCol}>{Variables?.Risk_2}</td>
                        <td className={Styles.secondCol}>{Variables?.Impact_Assessment}</td>
                        <td>{Variables?.Risk_Mitigation_Summary}</td>
                    </tr>
                    <tr className={Styles.borderRow}>
                        <td className={`${Styles.bgGray} ${Styles.secondCol}`}>{Variables?.Risk_3}</td>
                        <td className={`${Styles.bgGray} ${Styles.secondCol}`}>{Variables?.Impact_Assessment}</td>
                        <td className={Styles.bgGray}>{Variables?.Risk_Mitigation_Summary}</td>
                    </tr>
                    <tr >
                        <td className={Styles.firstcol} rowSpan={3}>{Variables?.Option_Three_Name}</td>
                        <td className={`${Styles.bgGray} ${Styles.secondCol}`}>{Variables?.Risk_1}</td>
                        <td className={Styles.secondCol}>{Variables?.Impact_Assessment}</td>
                        <td>{Variables?.Risk_Mitigation_Summary}</td>
                    </tr>
                    <tr>
                        <td className={`${Styles.bgGray} ${Styles.secondCol}`}>{Variables?.Risk_2}</td>
                        <td className={`${Styles.bgGray} ${Styles.secondCol}`}>{Variables?.Impact_Assessment}</td>
                        <td className={Styles.bgGray}>{Variables?.Risk_Mitigation_Summary}</td>
                    </tr>
                    <tr>
                        <td className={Styles.secondCol}>{Variables?.Risk_3}</td>
                        <td className={Styles.secondCol}>{Variables?.Impact_Assessment}</td>
                        <td>{Variables?.Risk_Mitigation_Summary}</td>
                    </tr>
                </table>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default RiskAndB;