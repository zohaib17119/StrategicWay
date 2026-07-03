import Styles from "./styles.module.scss"
const seasonal = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/seasonalquery.png"

const SeasonalSearchAI = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhatTodayAI}  ${Styles.CompetitorTrafficAI} ${Styles.KeywordPositioningAI} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{aspectRatio:'25/6',gap:'1cqw'}}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={`${Styles.ChildBox} text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <h3 className={`${Styles.ChildBoxTitle} noWrap`}>Seasonal Query Peaks:</h3>
                                        <h4 className={`graphik-reg`}>{Variables?.SeasonalPeaks}</h4>
                                    </div>
                                    <div>
                                        {/* <img className="m-0" style={{width:'18cqw'}} src={seasonal} alt="seasonal" /> */}
                                        <img
                                        fetchPriority="high"
                                        decoding="async"
                                        src={`https://quickchart.io/chart?width=420&height=270&c=${encodeURIComponent(
                                        JSON.stringify(VisualExplanation)
                                        )}`}
                                    />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} text-start bg-white`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Time-Based Intent Patterns: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.TimingInsights}</h4>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight} style={{height:'73%'}}>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>High-Impact Content Timing: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.ContentScheduleRecommendations} </h4>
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
export default SeasonalSearchAI;