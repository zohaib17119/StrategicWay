import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

// Competitive Landscape Overview
// Layout: 3-column table (Key Competitor | Positioning Summary | Strategic Implication)
// with 2 rows for Established Player and Disruptive Entrant

const CompetitiveLandscapeME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.CompetitiveLandscapeME_Table}`}>
                {/* Header Row */}
                <div className={Styles.CLTableHeader}>
                    <div className={Styles.CLCol1}><h4>Key Competitor</h4></div>
                    <div className={Styles.CLCol2}><h4>Positioning Summary:</h4></div>
                    <div className={Styles.CLCol3}><h4>Strategic Implication</h4></div>
                </div>
                {/* Row 1 - Established Player */}
                <div className={Styles.CLTableRow}>
                    <div className={`${Styles.CLCol1} ${Styles.CLCompetitorCell}`}>
                        <TooltipCustom content={Variables?.Competitor_1} icon={<span>{Variables?.Competitor_1}</span>} />
                    </div>
                    <div className={Styles.CLCol2}>
                        <ul>
                            <li><TooltipCustom content={Variables?.Positioning_Summary} icon={<span>{Variables?.Positioning_Summary}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.CLCol3}>
                        <TooltipCustom content={Variables?.Strategic_Implication} icon={<span>{Variables?.Strategic_Implication}</span>} />
                    </div>
                </div>
                {/* Row 2 - Disruptive Entrant */}
                <div className={`${Styles.CLTableRow} ${Styles.CLTableRowAlt}`}>
                    <div className={`${Styles.CLCol1} ${Styles.CLCompetitorCell}`}>
                        <TooltipCustom content={Variables?.Competitor_2} icon={<span>{Variables?.Competitor_2}</span>} />
                    </div>
                    <div className={Styles.CLCol2}>
                        <ul>
                            <li><TooltipCustom content={Variables?.Positioning_Summary} icon={<span>{Variables?.Positioning_Summary}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.CLCol3}>
                        <TooltipCustom content={Variables?.Strategic_Implication} icon={<span>{Variables?.Strategic_Implication}</span>} />
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}
export default CompetitiveLandscapeME;