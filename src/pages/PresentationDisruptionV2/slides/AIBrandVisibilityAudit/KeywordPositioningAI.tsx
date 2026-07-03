import Styles from "./styles.module.scss"
const who = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/keywordpositioning.png"

const KeywordPositioningAI = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhatTodayAI} ${Styles.KeywordPositioningAI} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapLeft} style={{gap:'1cqw'}}>
                        <div className={`${Styles.ChildBox}`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Frequency of Brand vs. Category Mentions: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.HighIntent_Terms}</h4>
                            </div>
                        </div>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Emotional Tone & Sentiment Markers: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.Keyword_Discrepancies}</h4>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div>
                            <h4 className="m-0 text-center">Search Rank vs AI Mentions:  </h4>
                            <h4 className="m-0 text-center">{Variables?.Search_Rank} & {Variables?.AIKeyword_Mention}</h4>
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
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default KeywordPositioningAI;