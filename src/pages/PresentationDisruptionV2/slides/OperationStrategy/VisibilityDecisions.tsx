import Styles from "./styles.module.scss"
const visibility = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/visibility.png"

const VisibilityDecisions = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.valueProposition} ${Styles.VisibilityDecisions}`}>  
                <div className={Styles.valueImgWrap}>
                    <div className={Styles.Visibilitylist}>
                        <div>
                            <ul>
                                <li> <b> Dashboards in Use: </b> {Variables?.LiveDashboards}</li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li> <b>Real-Time Signals: </b> {Variables?.PerformanceSignals}</li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li> <b>Measured KPIs: </b>{Variables?.OperationalKPIs}</li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li> <b>Course Corrections: </b>{Variables?.CourseCorrectionMechanisms}</li>
                            </ul>
                        </div>
                        <div>
                            <ul>
                                <li> <b>Analytic Insights: </b>{Variables?.RobiAnalyticsCapabilities}</li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <img fetchPriority="high" decoding="async"src={visibility} alt="visibility" />
                    </div>
                </div>   
               
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default VisibilityDecisions;