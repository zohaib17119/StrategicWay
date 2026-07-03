import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const FinancialImpact = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.CustomerBulletContainer}`}>     
                <div>
                    <ul>
                        <li><TooltipCustom content={Variables?.Revenue_Forecast} icon={<span>Revenue impact: {Variables?.Revenue_Forecast}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><TooltipCustom content={Variables?.Resource_Plan} icon={<span>Cost/resource breakdown: {Variables?.Resource_Plan}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><TooltipCustom content={Variables?.Payback_Metrics} icon={<span>Payback & ROI: {Variables?.Payback_Metrics}</span>} /></li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default FinancialImpact;