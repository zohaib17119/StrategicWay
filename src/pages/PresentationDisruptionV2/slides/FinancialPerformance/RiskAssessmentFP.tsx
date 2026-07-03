import Styles from "./styles.module.scss"
const RiskAssessmentFP = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.MarketingStrategy} ${Styles.RiskAssessmentFP} ${Styles.AppendixAndReferenceCM } ${Styles.ROIMethodologiesFP} ${Styles.ComprehensiveBreakdownSM}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapleft}>
                        <div className={Styles.ChildBoxBulletContainerWrap} >
                            <h4>Risks</h4>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading}>
                                    <h3>1</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Risk 1:</h3>
                                    <ul>
                                        <li>{Variables?.RiskFactor1}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading} style={{backgroundColor:'#1e70a0'}}>
                                    <h3>2</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Risk 2:</h3>
                                    <ul>
                                        <li> {Variables?.RiskFactor2}</li>
                                    </ul>
                                </div>
                            </div>
                            <div className={Styles.ChildBox}>
                                <div className={Styles.ChildBoxHeading} style={{backgroundColor:'var(--primary)'}}>
                                    <h3>3</h3>
                                </div>
                                <div className={Styles.ChildBoxBulletContainer} >
                                    <h3>Risk 3:</h3>
                                    <ul>
                                        <li> {Variables?.RiskFactor3}</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <h4>Mitigation Strategies:</h4>
                        <div className={Styles.ChildBox}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li> {Variables?.RiskMitigationPlan}</li>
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
export default RiskAssessmentFP;