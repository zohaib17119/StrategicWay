import Styles from "./styles.module.scss"
const estimatedrevenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/estimatedrevenue.png"
const seasonal = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/attributionto.png"

const AIVisibilityAI = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhatTodayAI}  ${Styles.CompetitorTrafficAI} ${Styles.KeywordPositioningAI} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{aspectRatio:'25/6',gap:'1cqw'}}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <h3 className={Styles.ChildBoxTitle}>Estimated Revenue Increase:</h3>
                                        <h4 className={`graphik-reg`}>{Variables?.ProjectedRevenueUplift}</h4>
                                    </div>
                                    <div>
                                        {/* <img style={{width:'18cqw'}} src={estimatedrevenue} alt="estimatedrevenue" /> */}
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
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <h3 className={Styles.ChildBoxTitle}>Attribution to AI Visibility:</h3>
                                        <h4 className={`graphik-reg`}>{Variables?.AttributionPercentage}</h4>
                                    </div>
                                    <div>
                                        <img style={{width:'18cqw'}} src={seasonal} alt="seasonal" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight} style={{height:'73%'}}>
                        <div className={`${Styles.ChildBox} bg-white border-0`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Product/Service Lines Affected: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.ImpactedLines}</h4>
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
export default AIVisibilityAI;