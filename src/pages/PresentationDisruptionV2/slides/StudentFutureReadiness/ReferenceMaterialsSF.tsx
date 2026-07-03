import Styles from "./styles.module.scss"
const ReferenceMaterialsSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.ReferenceMaterialsSF} ${Styles.CareerSuccessSF} ${Styles.MarketingStrategy} ${Styles.WhoWeSM} ${Styles.RetentionRiskSE} ${Styles.UntappedSocialSM} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBoxWrapLeft}>
                        <div className={Styles.ChildBox} style={{ border: 'none',background:'none' }}>
                            <div className={Styles.ChildBoxBulletContainer} >
                                <ul>
                                    <li><b>Assessment Data: </b>
                                        <ul>
                                            <li>{Variables?.AssessmentData}</li>
                                        </ul>
                                    </li>
                                    <li><b>Market Research: </b>
                                        <ul>
                                            <li>{Variables?.MarketResearch}</li>
                                        </ul>
                                    </li>
                                    <li><b>Academic Resources: </b>
                                        <ul>
                                            <li>{Variables?.AcademicResources}</li>
                                        </ul>
                                    </li>
                                    <li><b>Professional Organizations: </b>
                                        <ul>
                                            <li>{Variables?.ProfessionalOrganizations}</li>
                                        </ul>
                                    </li>
                                    <li><b>Career Pathways: </b>
                                        <ul>
                                            <li>{Variables?.CareerPathways}</li>
                                        </ul>
                                    </li>
                                    <li><b>Financial Analysis: </b>
                                        <ul>
                                            <li>{Variables?.FinancialAnalysis}</li>
                                        </ul>
                                    </li>
                                    <li><b>Timeline Details: </b>
                                        <ul>
                                            <li>{Variables?.TimelineDetails}</li>
                                        </ul>
                                    </li>
                                    <li><b>Contact Directory: </b>
                                        <ul>
                                            <li>{Variables?.ContactDirectory}</li>
                                        </ul>
                                    </li>
                                    <li><b>Additional Resources: </b>
                                        <ul>
                                            <li>{Variables?.AdditionalResources}</li>
                                        </ul>
                                    </li>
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
export default ReferenceMaterialsSF;