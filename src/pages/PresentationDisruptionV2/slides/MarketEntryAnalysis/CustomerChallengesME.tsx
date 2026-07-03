import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const CustomerChallengesME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.TechToolSE}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Pain Point 1</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Pain_Point_1} icon={<span>{Variables?.Pain_Point_1}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Pain Point 2</h3>

                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Pain_Point_2} icon={<span>{Variables?.Pain_Point_2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Emotional Trigger</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <ul >
                                <li><TooltipCustom content={Variables?.Emotional_Trigger} icon={<span>{Variables?.Emotional_Trigger}</span>} /></li>
                            </ul>
                        </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Strategic Angle</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <ul >
                                <li><TooltipCustom content={Variables?.Strategic_Angle} icon={<span>{Variables?.Strategic_Angle}</span>} /></li>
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
export default CustomerChallengesME;