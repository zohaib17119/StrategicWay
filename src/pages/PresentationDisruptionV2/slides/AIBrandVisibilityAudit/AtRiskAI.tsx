import Styles from "./styles.module.scss"
const who = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/atrisk.png"

const AtRiskAI = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.WhatTodayAI} ${Styles.KeywordPositioningAI} ${Styles.WhoWeSM}  ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{gap:'1cqw'}}>
                    <div className={`${Styles.ChildBoxWrapLeft} p-0`} style={{gap:'1cqw'}}>
                        <div className={`${Styles.ChildBox} bg-white`} style={{border:'0.1cqw solid var(--light-gray)'}}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>At-Risk Market Segments: </h3>
                                <h4 className={`graphik-reg`}>{Variables?.RiskSegments}</h4>
                            </div>
                        </div>
                        <div className={`${Styles.ChildBox} bg-white`} style={{border:'0.1cqw solid var(--light-gray)'}}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <h3 className={Styles.ChildBoxTitle}>Projected Share Loss:</h3>
                                <h4 className={`graphik-reg`}>{Variables?.ForecastedShareDecline}</h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBoxWrapRight} p-0`}>
                        <div className={`${Styles.ChildBox} border-0 justify-content-between`}>
                            <div>
                                <h4 className="m-0 ps-2 text-start"><b>Competitors Filling the Void:</b></h4>
                                <h4 className="m-0 ps-2 text-start">{Variables?.ThreatCompetitors}</h4>
                            </div>
                            <div>
                                {/* <img className="ms-2" src={who} alt="who" /> */}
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
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default AtRiskAI;