import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const CompetitorMonitoring = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.CompetitorMonitoring}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Emerging players to watch</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Emerging_Competitors} icon={<span>{Variables?.Emerging_Competitors}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Detected changes in messaging</h3>

                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li><TooltipCustom content={Variables?.Competitor_Content_Changes} icon={<span>{Variables?.Competitor_Content_Changes}</span>} /></li>
                            </ul>
                        </div>

                    </div>
                </div>
                <div className={`${Styles.ChildBoxWrap} mt-3`}>
                     <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>New traffic acquisition strategies</h3>

                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Competitor_New_Sources} icon={<span>{Variables?.Competitor_New_Sources}</span>} /></li>
                            </ul>
                        </div>

                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Recommended campaign timing</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                               <li><TooltipCustom content={Variables?.Recommended_Reaction_Window} icon={<span>{Variables?.Recommended_Reaction_Window}</span>} /></li>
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
export default CompetitorMonitoring;