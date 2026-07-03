import Styles from "./styles.module.scss"
const aisearch = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/aggregatesentiment.png"
const sentimenttone = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/brandpersonality.png"

const SentimentAI = ({ Variables, VisualExplanation }) => {
    console.log("asddfsdfVariablesVariablesVariables",Variables)
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhatTodayAI}  ${Styles.CompetitorTrafficAI} ${Styles.KeywordPositioningAI} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{gap:'0',aspectRatio:'21/6'}}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={`${Styles.ChildBox} bg-white border-0 text-center`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Aggregate Sentiment Profile: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.SentimentProfile}</h4>
                                <div className="text-center">
                                    {/* <img className="m-0" src={aisearch} alt="aisearch" style={{width:'20cqw'}} /> */}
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
                        <div className={`${Styles.ChildBox} border-0 bg-white text-center`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Brand Personality Archetype Detected: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.BrandArchetype}adasd</h4>
                                <div className="text-center">
                                    <img className="m-0" src={sentimenttone} alt="sentimenttone" style={{width:'20cqw'}} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapLeft} style={{height:'50%'}}>
                        <div className={`${Styles.ChildBox} text-center`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Alignment with Brand Values:</h3>
                                <h4 className={`graphik-reg`}>{Variables?.ValueAlignment}</h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} text-center`}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Reputational Opportunities or Concerns:</h3>
                                <h4 className={`graphik-reg`}>{Variables?.SentimentRisks}</h4>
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
export default SentimentAI;