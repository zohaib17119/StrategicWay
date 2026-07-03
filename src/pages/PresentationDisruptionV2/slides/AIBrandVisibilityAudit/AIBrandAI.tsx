import Styles from "./styles.module.scss"
const aisearch = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/visibilityindex.png"
const rankposition = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/rankposition.png"
const changeover = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/changeover.png"

const AIBrandAI = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.GettingFoundAI} ${Styles.WhatTodayAI}  ${Styles.CompetitorTrafficAI} ${Styles.KeywordPositioningAI} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={`${Styles.ChildBox} border-0 text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <h3 className={Styles.ChildBoxTitle}>Visibility Index Score:  </h3>
                                        <h4 className={`graphik-reg`}>{Variables?.VisibilityScore}</h4>
                                    </div>
                                    <div className="text-center">
                                        <img src={aisearch} alt="aisearch" style={{width:'14cqw'}} />
                                         
                                        <h2 className="mt-2">75%</h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} border-0 text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Share of Voice (vs. Competitors): </h3>
                                <h4 className={`graphik-reg`}>{Variables?.ShareOfVoice}</h4>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={`${Styles.ChildBox} border-0 text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <div>
                                    <h3 className={Styles.ChildBoxTitle}>Rank Position in Top Queries: </h3>
                                    <h4 className={`graphik-reg`}>{Variables?.TopQueryRank}</h4>
                                    {/* <img className="m-0" src={rankposition} alt="rankposition" style={{width:'38cqw'}} /> */}
                                    <img
                                          fetchPriority="high"
                                          decoding="async"
                                          src={`https://quickchart.io/chart?width=420&height=150&c=${encodeURIComponent(
                                            JSON.stringify(VisualExplanation)
                                          )}`}
                                        />
                                </div>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} border-0 text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Change Over Time:  </h3>
                                <h4 className={`graphik-reg`}>{Variables?.TrendMovement}</h4>
                                <img className="m-0" src={changeover} alt="changeover" style={{width:'35cqw'}} />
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
export default AIBrandAI;