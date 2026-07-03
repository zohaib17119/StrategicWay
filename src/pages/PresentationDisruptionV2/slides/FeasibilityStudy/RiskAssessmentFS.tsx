import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const RiskAssessmentFS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                </h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.StrategicTalent} ${Styles.RiskAssessment}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4 className={Styles.topTitle}>Risks</h4>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h4>Market Risks: </h4>
                                    <ul>
                                        <li>
                                            <TooltipCustom content={Variables?.Market_Risks} icon={<span>{Variables?.Market_Risks}</span>} />
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h4>Technical Risks: </h4>
                                    <ul>
                                        <li>
                                            <TooltipCustom content={Variables?.Technical_Risks} icon={<span>{Variables?.Technical_Risks}</span>} />
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h4>Financial Risks: </h4>
                                    <ul>
                                        <li>
                                            <TooltipCustom content={Variables?.Financial_Risks} icon={<span>{Variables?.Financial_Risks}</span>} />
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h4>Operational Risks: </h4>
                                    <ul>
                                        <li>
                                            <TooltipCustom content={Variables?.Operational_Risks} icon={<span>{Variables?.Operational_Risks}</span>} />
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <h4>Mitigation Plan</h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>
                                        <TooltipCustom
                                            content={Variables?.Mitigation_Strategies}
                                            icon={<span>{Variables?.Mitigation_Strategies}</span>}
                                        />
                                    </li>
                                </ul>
                            </div>
                        </div>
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
export default RiskAssessmentFS;