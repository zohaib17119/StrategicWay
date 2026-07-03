import Styles from "./styles.module.scss"
const uparrow = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/uparrowa.png"
const uparrowb = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/uparrowb.png"
const circle = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/whycircle.png"
const circlea = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/whycirclea.png"

const TradeScenarioTwoTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA} ${Styles.ComparableTradeTA} ${Styles.RiskAssessmentTA} ${Styles.TradingTeamTA} ${Styles.TradeScenarioTA} ${Styles.TradeScenarioOne} ${Styles.TradeScenarioTwoTA}`}>
                <table>
                    <tr className={Styles.firstRow}>
                        <td className={Styles.thirdCol}>Team</td>
                        <td className={Styles.thirdCol}>Receives</td>
                        <td className={Styles.thirdCol}>Sends</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Trading_Team}</td>
                        <td className={Styles.thirdCol}>{Variables?.TT_Receives}</td>
                        <td className={Styles.thirdCol}>{Variables?.Target_Player}</td>
                    </tr>
                    <tr className={Styles.thirdRow}>
                        <td className={Styles.thirdCol}>{Variables?.Acquiring_Team}</td>
                        <td className={Styles.thirdCol}>{Variables?.Target_Player}</td>
                        <td className={Styles.thirdCol}>{Variables?.AT_Sends}</td>
                    </tr>
                    <tr>
                        <td className={Styles.thirdCol}>{Variables?.Third_Team}</td>
                        <td className={Styles.thirdCol}>{Variables?.Third_Receives}</td>
                        <td className={Styles.thirdCol}>{Variables?.Third_Sends}</td>
                    </tr>
                </table>     
                <div className={Styles.topContainer}>
                    <div className={Styles.bottomContainer}>
                        <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                            <h2 className="text-center">Why {Variables?.Third_Team} Participates:</h2>
                            <ul>
                                <img src={circle} alt="circle" />
                                <li className="text-center">{Variables?.Third_Team_Motivation}</li>
                            </ul>
                        </div>
                        <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                            <h2 className="text-center">Salary Mechanics:</h2>
                            <ul>
                                <img src={circlea} alt="circlea" />
                                <li className="text-center">{Variables?.Salary_Flow_Description}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.bottomContainer}>
                    <div className={`${Styles.contentWrap} ${Styles.contentWrapLeft}`}>
                        <h2><img style={{width:"2cqw"}} src={uparrow} alt="uparrow" /> PROS</h2>
                        <ul>
                            <li>{Variables?.Pro_1}</li>
                            <li>{Variables?.Pro_2}</li>
                        </ul>
                    </div>
                    <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                        <h2><img style={{width:"2cqw"}} src={uparrowb} alt="uparrow" /> CONS</h2>
                        <ul>
                            <li>{Variables?.Con_1}</li>
                            <li>{Variables?.Con_2}</li>
                        </ul>
                    </div>
                </div>
                <div className={`${Styles.bottomContainer} border-0 p-0`}>
                    <h2> Feasibility Score: <span className="graphik-reg">{Variables?.Feasibility_2}/10</span></h2>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default TradeScenarioTwoTA;