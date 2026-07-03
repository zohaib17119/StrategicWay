import Styles from "./styles.module.scss"
const ExploringInvestmentFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.ExploringInvestmentFP} ${Styles.RiskAssessment}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainer} >
                            <h4 className={Styles.topTitle}>Opportunities</h4>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.Investment_1}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.Investment_2}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <ul>
                                        <li>{Variables?.Investment_3}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight} style={{height:"14cqh"}}>
                        <h4>Strategic Justification:</h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.StrategicAlignmentNarrative}</li>
                                </ul>
                            </div>
                        </div>
                        <h4>ROI Expectation:</h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.ReturnTimeHorizon}</li>
                                </ul>
                            </div>
                        </div>
                        <h4>Projected Outcome:</h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.InvestmentOutcomeNarrative}</li>
                                </ul>
                            </div>
                        </div>
                        <h4>Prioritization Rationale:</h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li>{Variables?.PrioritizationCriteria}</li>
                                </ul>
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
export default ExploringInvestmentFP;