import Styles from "./styles.module.scss"
const aisearch = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/aisearch.png"

const AISearchAI = ({ Variables, VisualExplanation }) => {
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
                                <h3 className={Styles.ChildBoxTitle}>Key Platforms Audited:  </h3>
                                <h4 className={`graphik-reg`}>{Variables?.AIMarketPlatforms}</h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Market Penetration Levels: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.PlatformPenetration}</h4>
                                {/* <img src={aisearch} alt="aisearch" style={{width:'32cqw'}} /> */}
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
                                <h3 className={Styles.ChildBoxTitle}>Usage Behavior by Region & Demographic:  </h3>
                                <h4 className={`graphik-reg`}>{Variables?.UserBehaviorInsights}</h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Strategic Notes for Positioning:  </h3>
                                <h4 className={`graphik-reg`}>{Variables?.PositioningImplications}</h4>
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
export default AISearchAI;