import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const CapabilityAndPerformancePS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic}  ${Styles.AutomatingWhat} ${Styles.OperationalExcellence} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{aspectRatio:'29/3',gap:'0.5cqw'}}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }}>
                                Top capability gap
                             </h3>
                            <h4><TooltipCustom content={Variables?.CapabilityGap1} icon={<span>{Variables?.CapabilityGap1}</span>} /></h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--primary)' }}>
                                Additional gaps
                            </h3>
                            <h4><TooltipCustom content={Variables?.CapabilityGap2} icon={<span>{Variables?.CapabilityGap2}, {Variables?.CapabilityGap3}</span>} /></h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: '#1e70a0'}} > 
                                Percentage of roles affected
                            </h3>
                            <h4><TooltipCustom content={Variables?.RoleImpactPct} icon={<span>{Variables?.RoleImpactPct}</span>} /></h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--black)'}} >
                                Skill readiness by business unit
                            </h3>
                            <h4><TooltipCustom content={Variables?.BusinessUnitSkillReadiness} icon={<span>{Variables?.BusinessUnitSkillReadiness}</span>} /></h4>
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
export default CapabilityAndPerformancePS;