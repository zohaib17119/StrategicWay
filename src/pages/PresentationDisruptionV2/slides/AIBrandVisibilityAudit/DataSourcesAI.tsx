import Styles from "./styles.module.scss"
const investment = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/premiumintelligence.png"
const forecast = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/realtime.png"
const matrics = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/aiengine.png"
const risk = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/customerbehavior.png" 
const DataSourcesAI = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.StrategicTalent}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.imagebox}>
                            <img src={investment} alt="investment" />
                            <h4>Premium Intelligence Platforms Used:</h4>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.PremiumPlatforms}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.imagebox}>
                            <img src={forecast} alt="forecast" />
                            <h4>Real-Time Search Volume & Keyword Analysis</h4>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.LiveSearchAnalytics}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.imagebox}>
                            <img src={matrics} alt="matrics" />
                            <h4>AI Engine Response Tracking & Context Mapping</h4>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.AIResponseAudit}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={Styles.imagebox}>
                            <img src={risk} alt="risk" />
                            <h4>Customer Behavior & Trends Monitoring</h4>
                        </div>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <ul>
                                <li>{Variables?.BehaviorDataSources}</li>
                            </ul>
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
export default DataSourcesAI;