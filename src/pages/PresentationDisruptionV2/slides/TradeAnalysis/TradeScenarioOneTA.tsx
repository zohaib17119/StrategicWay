import Styles from "./styles.module.scss"
const uparrow = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/uparrowa.png"
const uparrowb = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/uparrowb.png"

const TradeScenarioOneTA = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TargetPlayerTA} ${Styles.AcquiringTeamTA} ${Styles.ComparableTradeTA} ${Styles.RiskAssessmentTA} ${Styles.TradingTeamTA} ${Styles.TradeScenarioTA} ${Styles.TradeScenarioOne} `}>     
                <div className={Styles.topContainer}>
                    <div className={`text-center`}>
                        <h4>Trade Framework</h4>
                    </div>
                    <div className={Styles.bottomContainer}>
                        <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                            <h2>{Variables?.Trading_Team} Receives</h2>
                            <ul>
                                <li>{Variables?.Target_Player}</li>
                                <li>{Variables?.Target_Player}</li>
                            </ul>
                        </div>
                        <div className={`${Styles.contentWrap} ${Styles.contentWrapRight}`}>
                            <h2>{Variables?.Acquiring_Team} Receives</h2>
                            <ul>
                                <li>{Variables?.Outgoing_Player_1}</li>
                                <li>{Variables?.Salary_Out_1}</li>
                                <li>{Variables?.Outgoing_Player_2}</li>
                                <li>{Variables?.Salary_Out_2}</li>
                                <li>{Variables?.Draft_Pick_Included}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.bottomContainer} border-0 p-0`}>
                    <h2> Salary Match: <span className="graphik-reg">{Variables?.Total_Outgoing}    →    {Variables?.Target_Salary} </span></h2>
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
                    <h2> Feasibility Score: <span className="graphik-reg">{Variables?.Feasibility_1}/10</span></h2>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default TradeScenarioOneTA;