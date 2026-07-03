import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const investment = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/investment.png"
const forecast = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/forecast.png"
const matrics = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/matrics.png"
const risk = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/risk.png"
const FinancialAnalysisFS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                </h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.StrategicTalent}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.imagebox}>
                            <img fetchPriority="high" decoding="async"src={investment} alt="investment" />
                            <h4>Investment</h4>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom content={Variables?.CapEx_OpEx} icon={<span>{Variables?.CapEx_OpEx}</span>} />
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.imagebox}>
                            <img fetchPriority="high" decoding="async"src={forecast} alt="forecast" />
                            <h4>Forecast</h4>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom content={Variables?.Revenue_Cost_Forecast} icon={<span>{Variables?.Revenue_Cost_Forecast}</span>} />
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.imagebox}>
                            <img fetchPriority="high" decoding="async"src={matrics} alt="matrics" />
                            <h4>Financial Metrics</h4>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom content={Variables?.NPV_IRR_Payback} icon={<span>{Variables?.NPV_IRR_Payback}</span>} />
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.imagebox}>
                            <img fetchPriority="high" decoding="async"src={risk} alt="risk" />
                            <h4>Risk Sensitivity</h4>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom content={Variables?.Sensitivity_Analysis} icon={<span>{Variables?.Sensitivity_Analysis}</span>} />
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>
                    <TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} />
                </h4>
            </div>
        </div>
    )
}
export default FinancialAnalysisFS;