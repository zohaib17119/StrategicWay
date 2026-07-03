import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const tips = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/robiiconnew.png"

const AccountsReceivableYF = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.ExecutiveSummaryYF} ${Styles.CurrentForecastYF} ${Styles.AccountsPayableYF} ${Styles.AccountsReceivableYF} `}>
                <div className={Styles.mainCont}>
                    <div className={Styles.midContainer}>
                        <div className={Styles.contentWrap}>
                            <h4>Total Outstanding</h4>
                            <ul>
                                <li><TooltipCustom content={Variables?.TotalAR} icon={<span>{Variables?.TotalAR}</span>} /></li>
                            </ul>
                        </div>
                        <div className={Styles.contentWrap}>
                            <h4>Overdue</h4>
                            <ul>
                                <li><TooltipCustom content={Variables?.OverdueAR} icon={<span>{Variables?.OverdueAR}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <h5 className="text-center c-gray">Aging Breakdown</h5>
                    <div className={`${Styles.midContainer} ${Styles.midContCenter}`}>
                        <div className={Styles.contentWrap} style={{borderColor:"var(--secondary)"}}>
                            <h5>Current:</h5>
                            <ul>
                                <li><TooltipCustom content={Variables?.ARCurrent} icon={<span>{Variables?.ARCurrent}</span>} /></li>
                            </ul>
                        </div>
                        <div className={Styles.contentWrap} style={{borderColor:"var(--dark-primary)"}}>
                            <h5 style={{color:"var(--dark-primary)"}}>1 to 30</h5>
                            <ul>
                                <li><TooltipCustom content={Variables?.AR1to30} icon={<span>{Variables?.AR1to30}</span>} /></li>
                            </ul>
                        </div>
                        <div className={Styles.contentWrap} style={{borderColor:"var(--primary)"}}>
                            <h5 style={{color:"var(--primary)"}}>31 to 60</h5>
                            <ul>
                                <li><TooltipCustom content={Variables?.AR31to60} icon={<span>{Variables?.AR31to60}</span>} /></li>
                            </ul>
                        </div>
                        <div className={Styles.contentWrap}>
                            <h5>60+ Days</h5>
                            <ul>
                                <li><TooltipCustom content={Variables?.AR60Plus} icon={<span>{Variables?.AR60Plus}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>  
                <div className={Styles.midCont}>
                    <div className={Styles.contentWrap}>
                        <h5 className="text-center c-gray">Top 3 Overdue Accounts</h5>
                        <ul>
                            <li><span className={Styles.dot}>.</span> <TooltipCustom content={Variables?.OverdueCustomer1} icon={<span>{Variables?.OverdueCustomer1}</span>} /> - <TooltipCustom content={Variables?.OverdueAmount1} icon={<span>{Variables?.OverdueAmount1}</span>} /> <TooltipCustom content={Variables?.OverdueDays1} icon={<span>{Variables?.OverdueDays1}</span>} /></li>
                            <li><span className={Styles.dot}>.</span> <TooltipCustom content={Variables?.OverdueCustomer2} icon={<span>{Variables?.OverdueCustomer2}</span>} /> - <TooltipCustom content={Variables?.OverdueAmount2} icon={<span>{Variables?.OverdueAmount2}</span>} /> <TooltipCustom content={Variables?.OverdueDays2} icon={<span>{Variables?.OverdueDays2}</span>} /></li>
                            <li><span className={Styles.dot}>.</span> <TooltipCustom content={Variables?.OverdueCustomer3} icon={<span>{Variables?.OverdueCustomer3}</span>} /> - <TooltipCustom content={Variables?.OverdueAmount3} icon={<span>{Variables?.OverdueAmount3}</span>} /> <TooltipCustom content={Variables?.OverdueDays3} icon={<span>{Variables?.OverdueDays3}</span>} /></li>
                        </ul>
                    </div>
                </div>
                <div className={Styles.bottomCont}>
                    <div className={Styles.contentWrap}>
                        <ul>
                            <li> <img src={tips} alt="tips" />Robi recommends following up with <TooltipCustom content={Variables?.TopOverdueCustomer} icon={<span>{Variables?.TopOverdueCustomer}</span>} /></li>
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

export default AccountsReceivableYF;