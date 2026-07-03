import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const PerformanceEnablementPS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.PerformanceEnablement}  ${Styles.thestretegic}  ${Styles.AutomatingWhat} ${Styles.OperationalExcellence} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{aspectRatio:'36/3',gap:'0.5cqw'}}>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }}>
                                Performance philosophy
                             </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.PerformancePrinciple1} icon={<span>{Variables?.PerformancePrinciple1}</span>} /></li>
                                    <li><TooltipCustom content={Variables?.PerformancePrinciple2} icon={<span>{Variables?.PerformancePrinciple2}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }}>
                                Systems & tools
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.System1} icon={<span>{Variables?.System1}</span>} /></li>
                                    <li><TooltipCustom content={Variables?.System2} icon={<span>{Variables?.System2}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }} > 
                                Manager enablement initiatives
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.ManagerDevelopmentProgram} icon={<span>{Variables?.ManagerDevelopmentProgram}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }} >
                               Recognition approach
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.RecognitionModel} icon={<span>{Variables?.RecognitionModel}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }} >
                              Coaching frameworks
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.CoachingApproach} icon={<span>{Variables?.CoachingApproach}</span>} /></li>
                                </ul>
                            </h4>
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
export default PerformanceEnablementPS;