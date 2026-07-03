import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const StrengthDifferentiationME = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.EmpoweringTeamsSB} ${Styles.CompanyProfileSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Evaluation Criteria:</h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Evaluation_Criteria} icon={<span>{Variables?.Evaluation_Criteria}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Client Strengths: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Client_Strengths} icon={<span>{Variables?.Client_Strengths}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Client Gaps: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Client_Gaps} icon={<span>{Variables?.Client_Gaps}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3>Market Opportunity Zone: </h3>
                            <ul>
                                <li><TooltipCustom content={Variables?.Market_Opportunity_Zone} icon={<span>{Variables?.Market_Opportunity_Zone}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}
export default StrengthDifferentiationME;