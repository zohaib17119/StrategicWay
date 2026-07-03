import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const ExecutiveSummaryME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}  `}>
                <h4>Topline Market Opportunity:  </h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Takeaway_1} icon={<span>{Variables?.Takeaway_1}</span>} /></li>
                </ul>
                <h4>Competitive Implication: </h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Insight_1} icon={<span>{Variables?.Insight_1}</span>} /></li>
                </ul>
                <h4>Strategic Entry Option:</h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Takeaway_2} icon={<span>{Variables?.Takeaway_2}</span>} /></li>
                </ul>
                <h4>Execution Plan Overview: </h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Insight_2} icon={<span>{Variables?.Insight_2}</span>} /></li>
                </ul>
                <h4>Projected Outcome: </h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Takeaway_3} icon={<span>{Variables?.Takeaway_3}</span>} /></li>
                </ul>
                <h4>Market Entry Justification: </h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Summary_Line} icon={<span>{Variables?.Summary_Line}</span>} /></li>
                </ul>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}

export default ExecutiveSummaryME;