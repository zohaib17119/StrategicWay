import Styles from "./styles.module.scss"
const aisearch = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/aeoranking.png"

const GettingFoundAI = ({ Variables, VisualExplanation }) => {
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
                                <h3 className={Styles.ChildBoxTitle}>AEO Ranking Factors by Engine: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.AEOFactors}</h4>
                                <div className="text-center">
                                    {/* <img className="m-0" src={aisearch} alt="aisearch" style={{width:'25cqw'}} /> */}
                                     <img
                              fetchPriority="high"
                              decoding="async"
                              src={`https://quickchart.io/chart?width=420&height=200&c=${encodeURIComponent(
                                JSON.stringify(VisualExplanation)
                              )}`}
                            />
                                </div>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Required Content Structures & Markup: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.SchemaRequirements}</h4>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                {/* <div className="d-flex justify-content-between"> */}
                                        <h3 className={Styles.ChildBoxTitle}>Common AEO Pitfalls in Industry:</h3>
                                        <h4 className={`graphik-reg`}>{Variables?.CommonMistakes}</h4>
                                {/* </div> */}
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Top Recommendations for AEO Success: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.AEOStrategy}</h4>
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
export default GettingFoundAI;