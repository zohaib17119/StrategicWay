import Styles from "./styles.module.scss"
const arrow = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/arrow.png"
const BrandSearchAI = ({ Variables }) => {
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
                                Branded Keyword Volume
                             </h3>
                            <h4>
                                {Variables?.BrandSearchVolume}
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <img src={arrow} alt="arrow" />
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: '#1e70a0'}}>
                                Related Searches & Topic Clusters
                            </h3>
                            <h4 style={{color:"#1e70a0"}}>
                                {Variables?.TopicClusters}
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <img src={arrow} alt="arrow" />
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--primary)' }}> 
                                Top Performing Channels (Organic, Social, AI)
                            </h3>
                            <h4 style={{color:'var(--primary)'}}>
                                {Variables?.SearchChannels}
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <img src={arrow} alt="arrow" />
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--black)'}} >
                                Strategic Notes
                            </h3>
                            <h4>
                                {Variables?.BrandVolumeInsights}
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
export default BrandSearchAI;