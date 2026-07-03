import Styles from "./styles.module.scss"
const roi = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/roi.png"

const ROIbyInvestmentFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.audienceIntelligence} ${Styles.HistoricalPerformanceFP} ${Styles.salesStrategy}`}>
                <div className={Styles.valueImgWrap}>
                    <div className={Styles.chart}>
                        <img fetchPriority="high" decoding="async"src={roi} alt="roi" />
                    </div>
                    <div className={Styles.chartText}>
                        <div className={Styles.audienceContent}>
                            <h3>Marketing ROI:</h3>
                            <p>{Variables?.MarketingROI}</p>
                        </div>
                        <div className={Styles.audienceContent}>
                            <h3>Capital Investment ROI:</h3>
                            <p>{Variables?.CapitalROI}</p>
                        </div>
                        <div className={Styles.audienceContent}>
                            <h3>R&D ROI:</h3>
                            <p>{Variables?.RDROI}</p>
                        </div>
                        <div className={Styles.audienceContent}>
                            <h3>Investment Narrative:</h3>
                            <p>{Variables?.InvestmentReturnSummary}</p>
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

export default ROIbyInvestmentFP;