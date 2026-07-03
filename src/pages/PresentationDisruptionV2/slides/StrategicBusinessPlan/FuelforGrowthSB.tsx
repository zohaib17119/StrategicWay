import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const FuelforGrowthSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.SystemAndProcess} ${Styles.MarketingStrategy} ${Styles.CompetitorMonitoring} ${Styles.FuelforGrowthSB}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Capital Needed</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Funding_Amount} icon={<span>{Variables?.Funding_Amount}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Use of Funds</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li><TooltipCustom content={Variables?.Top_Three_Allocation_Areas} icon={<span>{Variables?.Top_Three_Allocation_Areas}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>Growth Impact</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li><TooltipCustom content={Variables?.Milestone_or_Outcome} icon={<span>{Variables?.Milestone_or_Outcome}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Ask Summary</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li><TooltipCustom content={Variables?.Investor_Ask_Statement} icon={<span>{Variables?.Investor_Ask_Statement}</span>} /></li>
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
export default FuelforGrowthSB;