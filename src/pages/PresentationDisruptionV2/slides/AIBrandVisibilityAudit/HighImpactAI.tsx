import Styles from "./styles.module.scss"
const estimatedrevenue = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/untappedopportunity.png"
const seasonal = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/audiencesegment.png"

const HighImpactAI = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.HighImpactAI} ${Styles.WhatTodayAI}  ${Styles.CompetitorTrafficAI} ${Styles.KeywordPositioningAI} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{aspectRatio:'25/6',gap:'1cqw'}}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={`${Styles.ChildBox} p-0 bg-white border-0`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <div className="h-100 d-flex text-center flex-column align-items-center justify-content-between">
                                    <div>
                                        <h3 className={Styles.ChildBoxTitle}>Untapped Opportunity Zones:</h3>
                                        <h4 className={`graphik-reg`}>{Variables?.GrowthClusters}</h4>
                                    </div>
                                    <div>
                                        {/* <img className="m-0" style={{width:'32cqw'}} src={estimatedrevenue} alt="estimatedrevenue" /> */}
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
                        <div className={`${Styles.ChildBox} p-0 bg-white border-0`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <div className="h-100 d-flex text-center flex-column align-items-center justify-content-between">
                                    <div>
                                        <h3 className={Styles.ChildBoxTitle}>Audience/Segment Focus:</h3>
                                        <h4 className={`graphik-reg`}>{Variables?.TargetSegments}</h4>
                                    </div>
                                    <div>
                                        <img className="m-0" style={{width:'32cqw'}} src={seasonal} alt="seasonal" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight} style={{height:'65%'}}>
                        <div className={`${Styles.ChildBox} p-0 text-center bg-white `}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 style={{marginTop:"-1cqw"}} className={Styles.ChildBoxTitle}>Recommended Content Types: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.RecommendedFormats}</h4>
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
export default HighImpactAI;