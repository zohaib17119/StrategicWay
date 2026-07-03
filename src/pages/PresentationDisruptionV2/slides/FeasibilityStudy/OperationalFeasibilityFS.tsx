import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const OperationalFeasibilityFS = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain} ${Styles.ProactiveRisk}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                </h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.BuildingRepeatable}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Talent Needs:</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom
                                        content={Variables?.Talent_Skills}
                                        icon={<span>{Variables?.Talent_Skills}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Process Alignment</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom
                                        content={Variables?.Process_Dependencies}
                                        icon={<span>{Variables?.Process_Dependencies}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Change Management</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>
                                    <TooltipCustom
                                        content={Variables?.Change_Readiness}
                                        icon={<span>{Variables?.Change_Readiness}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={`${Styles.ChildBox} ${Styles.ChildBoxFull}`}>
                        <div className={Styles.ChildBoxTitleBox}>
                            <h3 className={Styles.ChildBoxTitle}>Scalability</h3>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer}  >
                            <ul >
                                <li>
                                    <TooltipCustom
                                        content={Variables?.Scalability_Considerations}
                                        icon={<span>{Variables?.Scalability_Considerations}</span>}
                                    />
                                </li>
                            </ul>
                        </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>
                    <TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} />
                </h4>
            </div>
        </div>
    )
}
export default OperationalFeasibilityFS;