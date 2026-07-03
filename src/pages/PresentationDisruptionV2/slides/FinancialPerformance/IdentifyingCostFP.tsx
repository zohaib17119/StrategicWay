import Styles from "./styles.module.scss"
const identify = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/identify.png"
const IdentifyingCostFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.IdentifyingCost} ${Styles.identifyMarketFP} ${Styles.RiskAssessment}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.image}>
                        <img fetchPriority="high" decoding="async"src={identify} alt="identify" />
                    </div>
                    <div className={Styles.ChildBoxRight}>
                        <div className={Styles.ChildBoxWrapRight} style={{height:'14cqh'}}>
                            <h4>Cost-Saving Areas:</h4>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.Saving_Area_1}</li>
                                        <li>{Variables?.Saving_Area_2}</li>
                                        <li>{Variables?.Saving_Area_3}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className={Styles.ChildBoxWrapRight}>
                            <h4>Cost Efficiency Narrative:</h4>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.SavingsImpactNarrative}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className={Styles.ChildBoxWrapRight}>
                            <h4>% Cost Reduction from Baseline:</h4>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.SavingsImpactNarrative}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className={Styles.ChildBoxWrapRight}>
                            <h4>Efficiency Outcome:</h4>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.OptimizedOutcome}</li>
                                    </ul>
                                </div>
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
export default IdentifyingCostFP;