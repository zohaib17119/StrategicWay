import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const salesStrategy = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/salesStrategy.png"

const TrafficSources = ({Variables, VisualExplanation}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.trafficSources} ${Styles.audienceIntelligence} ${Styles.salesStrategy}`}>  
                <div className={Styles.valueImgWrap}>
                    <div className={Styles.chart}>
                        {/* <img fetchPriority="high" decoding="async"src={salesStrategy} alt="value Proposition" /> */}
                        <img fetchPriority="high" decoding="async"src={`https://quickchart.io/chart?width=500&height=450&c=${JSON.stringify(VisualExplanation)}`}/>
                    </div>
                    <div className={Styles.chartText}>
                        <div className={Styles.audienceContent}>
                            <h3>Primary inbound channels</h3>
                            <p><TooltipCustom content={Variables?.Top_Traffic_Sources} icon={<span>{Variables?.Top_Traffic_Sources}</span>} /></p>
                        </div>
                        <div className={Styles.chartTextInner}>
                            <div className={Styles.audienceContent}>
                                <h3>Average time on site</h3>
                                <p><TooltipCustom content={Variables?.Avg_Engagement_Time} icon={<span>{Variables?.Avg_Engagement_Time}</span>} /></p>
                            </div>
                            <div className={Styles.audienceContent}>
                                <h3>Bounce rate trend</h3>
                                <p><TooltipCustom content={Variables?.Bounce_Rate_Trend} icon={<span>{Variables?.Bounce_Rate_Trend}</span>} /></p>
                            </div>
                        </div>
                        <div className={Styles.audienceContent} style={{backgroundColor:"var(--playerTableRowColor)"}}>
                            <h3>Conversion friction points</h3>
                            <p><TooltipCustom content={Variables?.Funnel_Friction_Points} icon={<span>{Variables?.Funnel_Friction_Points}</span>} /></p>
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

export default TrafficSources;