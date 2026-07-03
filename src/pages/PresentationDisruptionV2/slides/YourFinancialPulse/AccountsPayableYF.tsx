import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const tips = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/tips.png"

const AccountsPayableYF = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.ExecutiveSummaryYF} ${Styles.CurrentForecastYF} ${Styles.AccountsPayableYF} `}>  
                <div className={Styles.midContainer}>
                     <div className={Styles.contentWrap}>
                        <h4>Total Bills Due:</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.TotalAP} icon={<span>{Variables?.TotalAP}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.contentWrap}>
                        <h4>Due This Week</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.ApDueThisWeek} icon={<span>{Variables?.ApDueThisWeek}</span>} /></li>
                        </ul>
                    </div>
                </div>
                <div className={Styles.midContainer}>
                     <div className={Styles.contentWrap} style={{backgroundColor:'var(--Light-Hover)'}}>
                        <h4>This Week:</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.ApDueThisWeek} icon={<span>{Variables?.ApDueThisWeek}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.contentWrap} style={{backgroundColor:'var(--Light-Hover)'}}>
                        <h4>Next Week</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.ApDueNextWeek} icon={<span>{Variables?.ApDueNextWeek}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.contentWrap} style={{backgroundColor:'var(--Light-Hover)'}}>
                        <h4>This Month</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.ApDueThisMonth} icon={<span>{Variables?.ApDueThisMonth}</span>} /></li>
                        </ul>
                    </div>
                </div>
                <div className={Styles.midCont}>
                    <div className={Styles.contentWrap}>
                        <h4 className="text-center">Top 3 Upcoming Bills</h4>
                        <ul>
                            <li><span className={Styles.dot}>.</span> <TooltipCustom content={Variables?.Vendor1} icon={<span>{Variables?.Vendor1}</span>} /> - <TooltipCustom content={Variables?.VendorAmount1} icon={<span>{Variables?.VendorAmount1}</span>} /> <span className="c-gray">due</span> <TooltipCustom content={Variables?.VendorDueDate1} icon={<span>{Variables?.VendorDueDate1}</span>} /></li>
                            <li><span className={Styles.dot}>.</span> <TooltipCustom content={Variables?.Vendor2} icon={<span>{Variables?.Vendor2}</span>} /> - <TooltipCustom content={Variables?.VendorAmount2} icon={<span>{Variables?.VendorAmount2}</span>} /> <span className="c-gray">due</span> <TooltipCustom content={Variables?.VendorDueDate2} icon={<span>{Variables?.VendorDueDate2}</span>} /></li>
                            <li><span className={Styles.dot}>.</span> <TooltipCustom content={Variables?.Vendor3} icon={<span>{Variables?.Vendor3}</span>} /> - <TooltipCustom content={Variables?.VendorAmount3} icon={<span>{Variables?.VendorAmount3}</span>} /> <span className="c-gray">due</span> <TooltipCustom content={Variables?.VendorDueDate3} icon={<span>{Variables?.VendorDueDate3}</span>} /></li>
                        </ul>
                    </div>
                </div>
                <div className={Styles.bottomCont}>
                    <div className={Styles.contentWrap}>
                        <ul>
                            <li> <img src={tips} alt="tips" /> Cash timing suggestion <TooltipCustom content={Variables?.APOptimizationTip} icon={<span>{Variables?.APOptimizationTip}</span>} /></li>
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

export default AccountsPayableYF;