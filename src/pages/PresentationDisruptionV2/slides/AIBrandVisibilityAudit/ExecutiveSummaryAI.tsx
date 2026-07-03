import Styles from "./styles.module.scss"

const ExecutiveSummaryAI = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>     
                <div>
                    <ul>
                        <li><b>Key Findings:</b></li>
                        <ul>
                            <li>{Variables?.KeyAuditFindings}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Strategic Implications </b></li>
                        <ul>
                            <li>{Variables?.ImplicationsSummary}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Priority Action Items </b></li>
                        <ul>
                            <li>{Variables?.ImmediateActions}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>ROI Impact </b></li>
                        <ul>
                            <li>{Variables?.ProjectedVisibilityROI}</li>
                        </ul>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ExecutiveSummaryAI;