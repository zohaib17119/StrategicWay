import Styles from "./styles.module.scss"
const shareof = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/shareof.png"
const who = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/ppportunitygap.png"

const AIVoiceAI = ({ Variables, VisualExplanation }) => {
    console.log("Variables",Variables)
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhatTodayAI} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapRight}>
                        <div className="text-center h-100 d-flex flex-column justify-content-between">
                            <div>
                                <h4 className="m-0">Share of Organic Search vs Share of AI-Driven Answers:</h4>
                                <h5 className="m-0">{Variables?.SearchShare} vs {Variables?.AIShare}</h5>
                            </div>
                            <div>
                                {/* <img src={shareof} alt="shareof" /> */}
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
                    <div className={Styles.ChildBoxWrapRight}>
                        <div className="text-center h-100 d-flex flex-column justify-content-between">
                            <div>
                                <h4 className="m-0">Opportunity Gap Identified: </h4>
                                <h5 className="m-0">{Variables?.OpportunityGap}asd</h5>
                            </div>
                            <div>
                                <img src={who} alt="who" />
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
export default AIVoiceAI;