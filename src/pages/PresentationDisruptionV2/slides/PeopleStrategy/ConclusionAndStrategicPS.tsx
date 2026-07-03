import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const ConclusionAndStrategicPS = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle} style={{ color: 'var(--primary)' }}>Summary of imperatives:</h3>
                            <h4><TooltipCustom content={Variables?.StrategicImperatives} icon={<span>{Variables?.StrategicImperatives}</span>} /></h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: '#1e70a0' }}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle} style={{ color: '#1e70a0' }}>Prioritized actions:</h3>
                            <h4><TooltipCustom content={Variables?.Recommendations} icon={<span>{Variables?.Recommendations}</span>} /></h4>
                        </div>

                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--secondary)' }}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h3 className={Styles.ChildBoxTitle} style={{ color: 'var(--secondary)' }}>Success enablers:</h3>
                            <h4><TooltipCustom content={Variables?.KeySuccessFactors} icon={<span>{Variables?.KeySuccessFactors}</span>} /></h4>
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
export default ConclusionAndStrategicPS;