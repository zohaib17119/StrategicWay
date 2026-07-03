import Styles from "./styles.module.scss"
const who = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/competitorvisibility.png"

const CompetitorVisibilityAI = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhatTodayAI}  ${Styles.CompetitorVisibilityAI} ${Styles.KeywordPositioningAI} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div>
                            <h4 className="m-0">Top AI-Recommended Brands:   </h4>
                            <h4 className="m-0">{Variables?.TopBrands}</h4>
                            {/* <img src={who} alt="who" /> */}
                            <img
                                                                    fetchPriority="high"
                                                                    decoding="async"
                                                                    src={`https://quickchart.io/chart?width=420&height=270&c=${encodeURIComponent(
                                                                    JSON.stringify(VisualExplanation)
                                                                    )}`}
                                                                />
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Brand Ranking Position: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.YourBrandRank}</h4>
                            </div>
                        </div>
                        <div className={Styles.ChildBox} style={{border:'none'}}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Visibility Differential vs. Competitors: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.VisibilityDelta}</h4>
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
export default CompetitorVisibilityAI;