import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const TechnicalFeasibilityFS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                </h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic}  ${Styles.AutomatingWhat} ${Styles.OperationalExcellence} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }}>
                                Technology Readiness
                             </h3>
                            <h4>
                                <TooltipCustom
                                    content={Variables?.Technology_Maturity}
                                    icon={<span>{Variables?.Technology_Maturity}</span>}
                                />
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--primary)' }}>
                                Infrastructure Needs
                            </h3>
                            <h4>
                                <TooltipCustom
                                    content={Variables?.Infrastructure_Requirements}
                                    icon={<span>{Variables?.Infrastructure_Requirements}</span>}
                                />
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: '#1e70a0'}} > 
                                Capability Gaps
                            </h3>
                            <h4>
                                <TooltipCustom
                                    content={Variables?.Capability_Gaps}
                                    icon={<span>{Variables?.Capability_Gaps}</span>}
                                />
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--black)'}} >
                                Delivery Complexity
                            </h3>
                            <h4>
                                <TooltipCustom
                                    content={Variables?.Implementation_Complexity}
                                    icon={<span>{Variables?.Implementation_Complexity}</span>}
                                />
                            </h4>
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
export default TechnicalFeasibilityFS;