import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const salesStrategy = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/salesStrategy.png"

const SalesStrategy = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.salesStrategy}`}>  
                <h3>Sales Process Overview: <span>Approach → Discovery → Value Proposition → Close</span></h3>
                <div className={Styles.valueImgWrap}>
                    <div>
                        <img fetchPriority="high" decoding="async"src={salesStrategy} alt="value Proposition" />
                    </div>
                    <div className={Styles.salesList}>
                        <div>
                            <ul>
                                <li><TooltipCustom content={Variables?.ApproachNarrative} icon={<span>Approach: ApproachNarrative{Variables?.ApproachNarrative}</span>} /></li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><TooltipCustom content={Variables?.DiscoveryNarrative} icon={<span>Discovery / Engagement: ApproachNarrative{Variables?.DiscoveryNarrative}</span>} /></li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><TooltipCustom content={Variables?.ValuePropNarrative} icon={<span>Value Proposition Presentation: ApproachNarrative{Variables?.ValuePropNarrative}</span>} /></li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><TooltipCustom content={Variables?.CloseNarrative} icon={<span>Close and Handoff: ApproachNarrative{Variables?.CloseNarrative}</span>} /></li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><TooltipCustom content={Variables?.SalesMotion} icon={<span>Sales Motion Type: ApproachNarrative{Variables?.SalesMotion}</span>} /></li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><TooltipCustom content={Variables?.SalesOrgStructure} icon={<span>Sales Organization Structure: ApproachNarrative{Variables?.SalesOrgStructure}</span>} /></li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><TooltipCustom content={Variables?.SalesTools} icon={<span>Enablement Tools and Strategy: ApproachNarrative{Variables?.SalesTools}</span>} /></li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li><TooltipCustom content={Variables?.SalesForecasting} icon={<span>Forecasting & Pipeline Model: ApproachNarrative{Variables?.SalesForecasting}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>     
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default SalesStrategy;