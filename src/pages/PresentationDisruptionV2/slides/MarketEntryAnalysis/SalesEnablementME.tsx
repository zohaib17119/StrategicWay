import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

// Sales Enablement and Conversion Plan
// Layout: Dark navy background, 4 staggered pill-shaped horizontal cards (white/light)
// Each pill: bold label left + content right, staggered indent left-to-right

const SalesEnablementME = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain} ${Styles.SalesEnablementME_Slide}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.SalesEnablementME_Container}`}>
                <div className={`${Styles.SalesPill} ${Styles.SalesPill1}`}>
                    <div className={Styles.SalesPillInner}>
                        <h3>Sales Tools:</h3>
                        <h4><TooltipCustom content={Variables?.Sales_Tools} icon={<span>{Variables?.Sales_Tools}</span>} /></h4>
                    </div>
                </div>
                <div className={`${Styles.SalesPill} ${Styles.SalesPill2}`}>
                    <div className={Styles.SalesPillInner}>
                        <h3>Lead Nurturing:</h3>
                        <h4><TooltipCustom content={Variables?.Lead_Nurturing} icon={<span>{Variables?.Lead_Nurturing}</span>} /></h4>
                    </div>
                </div>
                <div className={`${Styles.SalesPill} ${Styles.SalesPill3}`}>
                    <div className={Styles.SalesPillInner}>
                        <h3>Conversion Tactic:</h3>
                        <h4><TooltipCustom content={Variables?.Conversion_Tactic} icon={<span>{Variables?.Conversion_Tactic}</span>} /></h4>
                    </div>
                </div>
                <div className={`${Styles.SalesPill} ${Styles.SalesPill4}`}>
                    <div className={Styles.SalesPillInner}>
                        <h3>Sales Feedback Loop:</h3>
                        <h4><TooltipCustom content={Variables?.Sales_Feedback_Loop} icon={<span>{Variables?.Sales_Feedback_Loop}</span>} /></h4>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}
export default SalesEnablementME;