import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const cash = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/cashInbank.png"
const revenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/revenuethismonth.png"
const profitthismonth = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/profitthismonth.png"

const ExecutiveSummaryYF = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.ExecutiveSummaryYF} `}>  
                <div className={Styles.topContainer}>
                    <div className={Styles.contentWrap}>
                        <img src={cash} alt="cash" />
                        <h4>Cash In Bank</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.CashBalance} icon={<span>{Variables?.CashBalance}</span>} /></li>
                        </ul>
                        <ul className={Styles.topList}>
                            <li><span>.</span> <TooltipCustom content={Variables?.CashChange} icon={<span>{Variables?.CashChange}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.contentWrap}>
                        <img src={revenue} alt="revenue" />
                        <h4>Revenue This Month</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.MonthRevenue} icon={<span>{Variables?.MonthRevenue}</span>} /></li>
                        </ul>
                        <ul className={Styles.topList}>
                            <li><span>.</span> <TooltipCustom content={Variables?.RevenueVsLastMonth} icon={<span>{Variables?.RevenueVsLastMonth}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.contentWrap}>
                        <img src={profitthismonth} alt="profitthismonth" />
                        <h4>Profit This Month</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.MonthProfit} icon={<span>{Variables?.MonthProfit}</span>} /></li>
                        </ul>
                        <ul className={Styles.topList}>
                            <li><span>.</span><TooltipCustom content={Variables?.ProfitMargin} icon={<span>{Variables?.ProfitMargin}</span>} /></li>
                        </ul>
                    </div>
                </div>
                <div className={Styles.midContainer}>
                    <div className={Styles.contentWrap}>
                        <h4>One Thing to Know</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.KeyInsight} icon={<span>{Variables?.KeyInsight}</span>} /></li>
                        </ul>
                    </div>
                </div>
                <div className={Styles.bottomContainer}>
                    <div className={Styles.contentWrap}>
                        <h4>Status</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.OverallStatus} icon={<span>{Variables?.OverallStatus}</span>} /></li>
                        </ul>
                        <ul className={Styles.bottomList}>
                            <li><span>.</span> Healthy</li>
                            <li><span className="c-yellow">.</span> Watch</li>
                            <li><span className="c-red">.</span> Attention Needed</li>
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

export default ExecutiveSummaryYF;