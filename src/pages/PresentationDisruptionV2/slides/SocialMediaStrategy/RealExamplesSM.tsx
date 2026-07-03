import Styles from "./styles.module.scss"
const RealExamplesSM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes}  ${Styles.RealExamplesSM} ${Styles.OperationalExcellence} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--secondary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >Post Type Examples</h3>
                            <h4>
                                {Variables?.Post_Type_Examples}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: '#1e70a0' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >Platform Targeting</h3>
                            <h4>
                                {Variables?.Platform_Targeting}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox} style={{ borderColor: 'var(--primary)' }}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >Strategic Hook</h3>
                            <h4>
                                {Variables?.Strategic_Hook}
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
export default RealExamplesSM;