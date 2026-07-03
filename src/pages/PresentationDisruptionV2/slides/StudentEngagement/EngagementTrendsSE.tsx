import Styles from "./styles.module.scss"
const who = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/engagement.png"

const EngagementTrendsSE = ({ Variables, VisualExplanation }) => {
    console.log('variable...', )
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhoWeSM} ${Styles.EngagementTrendsSE} ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div>
                            <img fetchPriority="high" decoding="async"src={'https://quickchart.io/chart?c=' + JSON.stringify(VisualExplanation)} alt="who" />
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Trend Period:</h3>
                                <ul>
                                    <li>{Variables?.Trend_Period}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle} style={{ color: '#1e70a0' }}>High Engagement Segment:</h3>
                                <ul style={{ color: '#1e70a0' }}>
                                    <li>{Variables?.High_Engagement_Segment}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle} style={{ color: 'var(--primary)' }}>Declining Segment:</h3>
                                <ul style={{ color: 'var(--primary)' }}>
                                    <li>{Variables?.Declining_Segment}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Notable Event Impact:</h3>
                                <ul>
                                    <li>{Variables?.Notable_Event_Impact}</li>
                                </ul>
                            </div>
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
export default EngagementTrendsSE;