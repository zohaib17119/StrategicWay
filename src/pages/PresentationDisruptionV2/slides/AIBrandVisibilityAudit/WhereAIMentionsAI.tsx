import Styles from "./styles.module.scss"
const aisearch = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/mentionfrequency.png"
const sentimenttone = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/sentimenttone.png"

const WhereAIMentionsAI = ({ Variables, VisualExplanation }) => {
        console.log("VisualExplanation", VisualExplanation)
        console.log("VisualExplanation---Variables", Variables)
    
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhatTodayAI}  ${Styles.CompetitorTrafficAI} ${Styles.KeywordPositioningAI} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{gap:'0'}}>
                    <div className={Styles.ChildBoxWrapLeft}  style={{height:'145%'}}>
                        <div className={`${Styles.ChildBox} border-0 text-start`} style={{width:'63%'}}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Mention Frequency by Platform:   </h3>
                                <h4 className={`graphik-reg`}>{Variables?.Mention_Rate}</h4>
                                {/* <img className="m-0" src={aisearch} alt="aisearch" style={{width:'49cqw'}} /> */}
                                  <img
                                          fetchPriority="high"
                                          decoding="async"
                                          src={`https://quickchart.io/chart?width=420&height=150&c=${encodeURIComponent(
                                            JSON.stringify(VisualExplanation)
                                          )}`}
                                        />
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} border-0 bg-white text-start`} style={{width:'36%'}}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Sentiment & Tone of Mentions:  </h3>
                                <h4 className={`graphik-reg`}>{Variables?.Mention_Sentiment}</h4>
                                <div className="text-center">
                                    <img src={sentimenttone} alt="sentimenttone" style={{width:'19cqw'}} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapLeft} style={{height:'70%'}}>
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Common Topics & Use Cases: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.Mention_Contexts}</h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} bg-white text-start`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Contextual Risk Areas:</h3>
                                <h4 className={`graphik-reg`}>{Variables?.Negative_Framing}</h4>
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
export default WhereAIMentionsAI;