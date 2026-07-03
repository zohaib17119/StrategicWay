import Styles from "./styles.module.scss"
const bag = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/bag.png"
const uparrow = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/uparrow.png"
const clock = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/clock.png"

const TradeScenarioThreeTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA} ${Styles.ComparableTradeTA} ${Styles.RiskAssessmentTA} ${Styles.TradingTeamTA} ${Styles.TradeScenarioTA} ${Styles.TradeScenarioThreeTA}`}>     
                <div className={Styles.tableWrap}>
                    <table>
                        <h3>{Variables?.Trading_Team} Receives</h3>
                        <tr className={Styles.firstRowN}>
                            <td className={Styles.thirdCol}>Asset</td>
                            <td className={Styles.thirdCol}>Timeline?</td>
                        </tr>
                        <tr>
                            <td className={Styles.thirdCol}><img src={bag} alt="bag" /> <span>{Variables?.Future_Pick_1}</span> </td>
                            <td className={Styles.thirdCol}><span>{Variables?.Future_Year_1}</span></td>
                        </tr>
                        <tr>
                            <td className={Styles.thirdCol}><img src={bag} alt="bag" /> <span>{Variables?.Future_Pick_2}</span></td>
                            <td className={Styles.thirdCol}><span>{Variables?.Future_Year_2}</span></td>
                        </tr>
                        <tr>
                            <td className={Styles.thirdCol}><img src={uparrow} alt="uparrow" /><span>{Variables?.Pick_Swap_Rights}</span> </td>
                            <td className={Styles.thirdCol}><span>{Variables?.Swap_Years}</span></td>
                        </tr>
                    </table>
                    <table className={Styles.secondTable}>
                        <h3>Pick Value Analysis</h3>
                        <tr className={Styles.firstRowN}>
                            <td className={Styles.thirdCol}></td>
                        </tr>
                        <tr className={Styles.firstRow}>
                            <td  className={Styles.thirdCol}>{Variables?.Acquiring_Team} <img src={clock} alt="clock" /> <span> Projected Competitiveness in {Variables?.Future_Year_1}: {Variables?.Projection} </span></td>
                        </tr>
                        <tr className={Styles.lastRow}>
                            <td className={Styles.thirdCol}>Estimated Pick Range: {Variables?.Pick_Range_Estimate}</td>
                        </tr>
                    </table>
                </div>
                <div className={`${Styles.bottomContainer} ${Styles.bottomContainerSingle}`}>
                    <div className={Styles.contentWrap}>
                        <h2>{Variables?.Acquiring_Team}Trade-Offs:</h2>
                        <ul>
                            <li>{Variables?.Trading_Team}: {Variables?.TT_Tradeoff}</li>
                            <li>{Variables?.Acquiring_Team}: {Variables?.AT_Tradeoff}</li>
                        </ul>
                    </div>
                </div>
                <div className={`${Styles.bottomContainer} border-0 p-0`}>
                    <h2> Feasibility Score: <span className="graphik-reg">{Variables?.Feasibility_4}/10</span></h2>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default TradeScenarioThreeTA;