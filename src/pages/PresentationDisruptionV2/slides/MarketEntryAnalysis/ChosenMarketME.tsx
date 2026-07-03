import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

// Chosen Market Entry Path
// Layout: Dark navy left column (Selected Strategy) + 3 stacked right sections:
//         Justification | Risk Factor (highlighted) | Mitigation Strategy

const ChosenMarketME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.ChosenMarketME_Layout}`}>
                {/* Left: dark panel with entry model name */}
                <div className={Styles.ChosenLeft}>
                    <h3><TooltipCustom content={Variables?.Selected_Strategy} icon={<span>{Variables?.Selected_Strategy}</span>} /></h3>
                </div>
                {/* Right: 3 stacked sections */}
                <div className={Styles.ChosenRight}>
                    <div className={Styles.ChosenSection}>
                        <h4 className={Styles.ChosenSectionLabel}>Justification</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Justification} icon={<span>{Variables?.Justification}</span>} /></li>
                        </ul>
                    </div>
                    <div className={`${Styles.ChosenSection} ${Styles.ChosenSectionHighlight}`}>
                        <h4 className={Styles.ChosenSectionLabel}>Risk Factor</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Risk_Factor} icon={<span>{Variables?.Risk_Factor}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.ChosenSection}>
                        <h4 className={Styles.ChosenSectionLabel}>Mitigation Strategy</h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Mitigation_Strategy} icon={<span>{Variables?.Mitigation_Strategy}</span>} /></li>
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
export default ChosenMarketME;