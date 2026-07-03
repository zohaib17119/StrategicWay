import Styles from "./styles.module.scss"
const career = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/personal-assessment.png"
const PersonalAssessmentSF = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.CareerSuccessSF} ${Styles.MarketingStrategy} ${Styles.WhoWeSM} ${Styles.RetentionRiskSE} ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ border: 'none',background:'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li><b>Assessment Date: </b>{Variables?.Assessment_Date}</li>
                                    <li><b>Academic Status: </b>{Variables?.Academic_Status}</li>
                                    <li><b>Experience Level: </b>{Variables?.Experience_Level}</li>
                                    <li><b>Interest Profile: </b>{Variables?.Interest_Profile}</li>
                                    <li><b>Primary Strength: </b>{Variables?.Primary_Strength}</li>
                                    <li><b>Core Values: </b>{Variables?.Core_Values}</li>
                                    <li><b>Personality Type: </b>{Variables?.Personality_Type}</li>
                                    <li><b>Demonstrated Skills: </b>{Variables?.Demonstrated_Skills}</li>
                                    <li><b>Industry Growth Rate: </b>{Variables?.Industry_Growth_Rate}</li>
                                    <li><b>Job Market Status: </b>{Variables?.Job_Market_Status}</li>
                                    <li><b>Geographic Opportunities: </b>{Variables?.Geographic_Opportunities}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={Styles.ChildBoxWrapRight}>
                        <img fetchPriority="high" decoding="async"src={`https://quickchart.io/chart?c=${JSON.stringify(VisualExplanation)}`} alt="career" />
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default PersonalAssessmentSF;