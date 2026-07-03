import Styles from "./styles.module.scss"
const roi = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/ebita.png"
const revenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/ebita-revenue.png"

const EBITAAnalysisFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.audienceIntelligence} ${Styles.HistoricalPerformanceFP} ${Styles.EBITAAnalysisFP} ${Styles.salesStrategy}`}>
                <div className={Styles.valueImgWrap}>
                    <div className={Styles.chart}>
                        <div className={Styles.chartBox}>
                            <h5>EBITA Over Time (in $M)</h5>
                            <h6>EBITA  (in $M)</h6>
                            <img fetchPriority="high" decoding="async"src={roi} alt="roi" />
                        </div>
                        <div className={Styles.chartBox}>
                            <h5>EBITA Margin vs Revenue</h5>
                            <h6>Percentage / Revenue (%M)</h6>
                            <img fetchPriority="high" decoding="async"src={revenue} alt="revenue" />
                        </div>
                    </div>
                    <div className={Styles.chartText}>
                        <div className={Styles.audienceContent}>
                            <h3>EBITA:</h3>
                            <p>{Variables?.EBITAValue}</p>
                        </div>
                        <div className={Styles.audienceContent}>
                            <h3>EBITA Margin:</h3>
                            <p>{Variables?.EBITAMargin}</p>
                        </div>
                        <div className={Styles.audienceContent}>
                            <h3>Historical Change:</h3>
                            <p>{Variables?.EBITAChange}</p>
                        </div>
                        <div className={Styles.audienceContent}>
                            <h3>Commentary:</h3>
                            <p>{Variables?.EBITAInsight}</p>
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

export default EBITAAnalysisFP;