import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const arrow = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/arrow.png"
const StreamliningOperationsSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.StreamliningOperationsSB}  ${Styles.AutomatingWhat} ${Styles.OperationalExcellence} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }}>
                                Insight
                             </h3>
                            <h4><TooltipCustom content={Variables?.Insight} icon={<span>{Variables?.Insight}</span>} /></h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <img fetchPriority="high" decoding="async"src={arrow} alt="arrow" />
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: '#1e70a0'}}>
                                Strategy
                            </h3>
                            <h4 style={{color:"#1e70a0"}}><TooltipCustom content={Variables?.Strategy} icon={<span>{Variables?.Strategy}</span>} /></h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <img fetchPriority="high" decoding="async"src={arrow} alt="arrow" />
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--primary)' }}> 
                                Execution
                            </h3>
                            <h4 style={{color:'var(--primary)'}}><TooltipCustom content={Variables?.Execution} icon={<span>{Variables?.Execution}</span>} /></h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <img fetchPriority="high" decoding="async"src={arrow} alt="arrow" />
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--black)'}} >
                                Summary
                            </h3>
                            <h4><TooltipCustom content={Variables?.Summary} icon={<span>{Variables?.Summary}</span>} /></h4>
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
export default StreamliningOperationsSB;