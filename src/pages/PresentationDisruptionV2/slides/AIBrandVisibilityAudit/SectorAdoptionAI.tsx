import Styles from "./styles.module.scss"
const aisearch = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/volumeof.png"
const brandmentions = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/brandmentions.png"

const SectorAdoptionAI = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhatTodayAI}  ${Styles.CompetitorTrafficAI} ${Styles.KeywordPositioningAI} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Top AI Use Cases in Industry:  </h3>
                                <h4 className={`graphik-reg`}>{Variables?.TopUseCases}</h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Volume of AI-Driven Searches:</h3>
                                <h4 className={`graphik-reg`}>{Variables?.SearchVolume}</h4>
                                {/* <img className="m-0" src={aisearch} alt="aisearch" style={{width:'34cqw'}} /> */}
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
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <h3 className={Styles.ChildBoxTitle}>Brand Mentions via AI:  </h3>
                                        <h4 className={`graphik-reg`}>{Variables?.BrandAIHits}</h4>
                                    </div>
                                    <div>
                                        <img className="m-0" src={brandmentions} alt="brandmentions" style={{ width: '17cqw' }} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Observed Industry Trends:   </h3>
                                <h4 className={`graphik-reg`}>{Variables?.AIUsageTrends}</h4>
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
export default SectorAdoptionAI;