import Styles from "./styles.module.scss"
const speed = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/speed-icon.png"
const scale = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/scale.png"
const precision = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/precision.png"
const consistancy = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/consistency.png"
const alignment = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/alignment.png"
const Thestretegic = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic}  ${Styles.AutomatingWhat} ${Styles.OperationalExcellence} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--black)' }}>
                                Speed
                                <img fetchPriority="high" decoding="async"src={speed} alt="speed" />    
                             </h3>
                            <h4>
                                {Variables?.SpeedInsight || "From strategy to implementation, fast."}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: '#1d4769' }}>
                                Scale
                                <img fetchPriority="high" decoding="async"src={scale} alt="scale" />    
                            </h3>
                            <h4>
                                {Variables?.ScaleInsight || "Every department, every initiative, connected."}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: '#1e70a0'}} > 
                                Precision
                             <img fetchPriority="high" decoding="async"src={precision} alt="precision" />    
                            </h3>
                            <h4>
                                {Variables?.PrecisionInsight || "Data-backed, action-ready decisions."}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--primary)'}} >
                                Consistency
                                <img fetchPriority="high" decoding="async"src={consistancy} alt="consistancy" />                
                            </h3>
                            <h4>
                                {Variables?.ConsistencyInsight || "Execution that repeats and improves."}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: '#a6a6a6'}} >
                                Alignment
                            <img fetchPriority="high" decoding="async"src={alignment} alt="alignment" />    
                            </h3>
                            <h4>
                                {Variables?.AlignmentInsight || "Everyone focused on what matters most."}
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
export default Thestretegic;
