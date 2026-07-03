import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const ExecutiveSummary = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={Styles.BulletContainer}>     
                <div>
                    <ul className="mb-1">
                        <li><TooltipCustom content={Variables?.Segmentation_Approach} icon={<span>Strategic priorities: {Variables?.Segmentation_Approach}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><TooltipCustom content={Variables?.Channel_Techniques} icon={<span>Channel optimization using {Variables?.Channel_Techniques}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><TooltipCustom content={Variables?.Sales_Enablement_Methods} icon={<span>Enhanced pipeline acceleration via {Variables?.Sales_Enablement_Methods}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><TooltipCustom content={Variables?.Engagement_Model} icon={<span>Strategic shift to {Variables?.Engagement_Model}</span>} /></li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ExecutiveSummary;