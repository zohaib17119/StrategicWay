import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const topexpnese = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/topexpense.png"
const expenseanomaly = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/expenseanomaly.png"

const TableContentsYF = ({Variables, VisualExplanation}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA} ${Styles.TableContentsYF}  `}>
                <div className={Styles.mainTop}>
                    <div className={Styles.mainToptable}>
                        <table>
                            <tr className={Styles.firstRow}>
                                <td className={Styles.thirdCol}>This Week</td>
                                <td className={Styles.thirdCol}>Last Week</td>
                            </tr>
                            <tr>
                                <td className={Styles.thirdCol}>Revenue: <TooltipCustom content={Variables?.WeekRevenue} icon={<span>{Variables?.WeekRevenue}</span>} /></td>
                                <td className={Styles.thirdCol}>Revenue: <TooltipCustom content={Variables?.LastWeekRevenue} icon={<span>{Variables?.LastWeekRevenue}</span>} /></td>
                            </tr>
                            <tr className={Styles.thirdRow}>
                                <td className={Styles.thirdCol}>Expenses: <TooltipCustom content={Variables?.WeekExpenses} icon={<span>{Variables?.WeekExpenses}</span>} /></td>
                                <td className={Styles.thirdCol}>Change: <TooltipCustom content={Variables?.ExpenseWeekChange} icon={<span>{Variables?.ExpenseWeekChange}</span>} /></td>
                            </tr>
                            <tr>
                                <td className={Styles.thirdCol}>Net: <TooltipCustom content={Variables?.WeekNet} icon={<span>{Variables?.WeekNet}</span>} /></td>
                                <td className={Styles.thirdCol}>Net: <TooltipCustom content={Variables?.LastWeekNet} icon={<span>{Variables?.LastWeekNet}</span>} /></td>
                            </tr>
                        </table>
                    </div>
                    <div className={Styles.bottomContainer}>
                        <h4 className="text-center c-gray">Top Expense This Week</h4>
                        <img
                                fetchPriority="high"
                                style={{ width: '34cqw', height: '33cqh' }}
                                decoding="async"
                                src={`https://quickchart.io/chart?width=500&height=300&c=${encodeURIComponent(
                                    JSON.stringify(VisualExplanation)
                                )}`}
                            />
                        <ul>
                            <li><span style={{color:'var(--secondary)'}}>.</span><TooltipCustom content={Variables?.ExpenseCategory1} icon={<span>{Variables?.ExpenseCategory1}</span>} /> - <TooltipCustom content={Variables?.ExpenseAmount1} icon={<span>{Variables?.ExpenseAmount1}</span>} /></li>
                            <li><span style={{color:'var(--dark-primary)'}}>.</span><TooltipCustom content={Variables?.ExpenseCategory2} icon={<span>{Variables?.ExpenseCategory2}</span>} /> - <TooltipCustom content={Variables?.ExpenseAmount2} icon={<span>{Variables?.ExpenseAmount2}</span>} /></li>
                            <li><span style={{color:'var(--primary)'}}>.</span><TooltipCustom content={Variables?.ExpenseCategory3} icon={<span>{Variables?.ExpenseCategory3}</span>} /> - <TooltipCustom content={Variables?.ExpenseAmount3} icon={<span>{Variables?.ExpenseAmount3}</span>} /></li>
                        </ul>
                    </div>
                </div>     
                <div className={Styles.bottomCont}>
                    <div className={Styles.contentWrap}>
                        <ul>
                            <li> <img src={expenseanomaly} alt="tips" /> <TooltipCustom content={Variables?.ExpenseAnomaly} icon={<span>{Variables?.ExpenseAnomaly}</span>} /></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}

export default TableContentsYF;