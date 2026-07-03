import Styles from "./styles.module.scss"
const roi = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/historical.png"

const HistoricalPerformanceFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.audienceIntelligence} ${Styles.HistoricalPerformanceFP} ${Styles.Historical} ${Styles.salesStrategy}`}>
                <div className={Styles.valueImgWrap}>
                    <div className={Styles.chart}>
                        <h4>Historical Performance Trends (5 Years)</h4>
                        <h5>Value</h5>
                        <img fetchPriority="high" decoding="async"src={roi} alt="roi" />
                    </div>
                    <div className={Styles.chartText}>
                        <div className={Styles.audienceContent}>
                            <h3>Revenue Trend (5 Years):</h3>
                            <p>{Variables?.RevenueTrend}</p>
                        </div>
                        <div className={Styles.audienceContent}>
                            <h3>Gross Margin Movement:</h3>
                            <p>{Variables?.MarginTrend}</p>
                        </div>
                        <div className={Styles.audienceContent}>
                            <h3>EBITDA Evolution:</h3>
                            <p>{Variables?.EBITDATrend}</p>
                        </div>
                        <div className={Styles.audienceContent}>
                            <h3>Growth Commentary:</h3>
                            <p>{Variables?.PerformanceNarrative}</p>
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

export default HistoricalPerformanceFP;