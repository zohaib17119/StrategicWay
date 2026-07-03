import Styles from "./styles.module.scss"

const TableOfContentsSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.TableOfContentsSM} ${Styles.TableOfContentsSE}`}>
                <div className={Styles.tableList}>
                    <div>
                        <div className={`${Styles.strategy} ${Styles.listBorder}`}>
                            <ul>
                                <li>Executive Summary</li>
                                <li>Strategic Retention Objectives</li>
                                <li>Engagement Trends Overview</li>
                                <li>Student Risk Profiles</li>
                                <li>Program Participation Analysis</li>
                                <li>Engagement Funnel Metrics</li>
                                <li>Equity and Inclusion Gaps</li>
                                <li>Retention Performance Snapshot</li>
                                <li>Gap Analysis</li>
                                <li>Root Cause Analysis of Attrition</li>
                                <li>Retention Risk Scoring Model</li>
                                <li>Voice of the Student Insights</li>
                                <li>Engagement by Segment or Persona</li>
                                <li>Advising & Intervention Highlights</li>
                                <li>Faculty Impact Summary</li>
                                <li>Tech & Tool Usage Overview</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.execution} ${Styles.listBorder}`}>
                        <ul>
                            <li>Communication Campaign Performance</li>
                            <li>Engagement Enablement Plan</li>
                            <li>Cross-Functional Collaboration</li>
                            <li>Retention Strategy Map</li>
                            <li>Engagement Improvement Timeline</li>
                            <li>Student Success Metrics & KPIs</li>
                            <li>Program Investment ROI</li>
                            <li>Academic & Non-Academic Factors</li>
                            <li>Local/Regional Benchmark Comparison</li>
                            <li>Operational Recommendations</li>
                            <li>Strategic Themes Overview</li>
                            <li>Strategic Recommendations Summary</li>
                            <li>Stakeholder Communication Plan</li>
                            <li>Questions & Alignment Discussion</li>
                            <li>Thank You</li>
                            <li>Supporting Data and Appendix</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default TableOfContentsSE;