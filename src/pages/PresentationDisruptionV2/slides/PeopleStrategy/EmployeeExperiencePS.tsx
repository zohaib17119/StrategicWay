import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const EmployeeExperiencePS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy}`}>
                <div className={Styles.ChildBoxWrap} style={{height:'24/6'}}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--primary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Experience principles</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.ExperiencePrinciple1} icon={<span>{Variables?.ExperiencePrinciple1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.ExperiencePrinciple2} icon={<span>{Variables?.ExperiencePrinciple2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#1e70a0' }}>
                            <h3 className={Styles.ChildBoxTitle}>Moments that matter</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Moment1} icon={<span>{Variables?.Moment1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Moment2} icon={<span>{Variables?.Moment2}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Moment3} icon={<span>{Variables?.Moment3}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--secondary)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Friction points</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Friction1} icon={<span>{Variables?.Friction1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Friction2} icon={<span>{Variables?.Friction2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: 'var(--black)' }}>
                            <h3 className={Styles.ChildBoxTitle}>Personalization triggers</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li><TooltipCustom content={Variables?.Trigger1} icon={<span>{Variables?.Trigger1}</span>} /></li>
                                <li><TooltipCustom content={Variables?.Trigger2} icon={<span>{Variables?.Trigger2}</span>} /></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxTitleBox} style={{ backgroundColor: '#808080' }}>
                            <h3 className={Styles.ChildBoxTitle}>Outcomes Achieved</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <ul >
                                <li><TooltipCustom content={Variables?.EVP_TieIn} icon={<span>{Variables?.EVP_TieIn}</span>} /></li>
                            </ul>
                        </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default EmployeeExperiencePS;