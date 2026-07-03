import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const enhance = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/enhance.png"

const EnhancingCustomerSB = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.ExpandingMarketSB} ${Styles.EnhancingCustomerSB}`}>
                <div className={Styles.wrapper}>
                    <div>
                        <img fetchPriority="high" decoding="async"src={enhance} alt="enhance" />
                    </div>
                    <div className={Styles.wrapperPoints}>
                        <ul>
                            <li><b>Insight </b>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Insight} icon={<span>{Variables?.Insight}</span>} /></li>
                                </ul>
                            </li>
                        </ul>
                        <ul>
                            <li><b>Strategy </b>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Strategy} icon={<span>{Variables?.Strategy}</span>} /></li>
                                </ul>
                            </li>
                        </ul>
                        <ul>
                            <li><b>Execution </b>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Execution} icon={<span>{Variables?.Execution}</span>} /></li>
                                </ul>
                            </li>
                        </ul>
                        <ul className={Styles.bottom}>
                            <li><b>Summary </b>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Summary} icon={<span>{Variables?.Summary}</span>} /></li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>        
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default EnhancingCustomerSB;