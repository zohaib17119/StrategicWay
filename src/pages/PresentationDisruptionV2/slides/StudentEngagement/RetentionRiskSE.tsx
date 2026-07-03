import Styles from "./styles.module.scss"
const who = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/retention.png"
const RetentionRiskSE = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhoWeSM} ${Styles.RetentionRiskSE} ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div>
                            <img fetchPriority="high" decoding="async"src={'https://quickchart.io/chart?c=' + encodeURIComponent(JSON.stringify(VisualExplanation))} alt="who" />
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Risk Criteria:</h3>
                                <ul>
                                    <li>{Variables?.Risk_Criteria}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Risk Score Threshold:</h3>
                                <ul>
                                    <li>{Variables?.Risk_Score_Threshold}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>High-Risk Population Size:</h3>
                                <ul>
                                    <li>{Variables?.High_Risk_Population_Size}</li>
                                </ul>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{ border: 'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Intervention Opportunity:</h3>
                                <ul>
                                    <li>{Variables?.Intervention_Opportunity}</li>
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
export default RetentionRiskSE;