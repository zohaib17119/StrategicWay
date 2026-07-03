import Styles from "./styles.module.scss"

const ExecutiveSummarySE = ({Variables}) => {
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
                            <li>{Variables?.Engagement_Trend_Headline}</li>
                            <li>{Variables?.Retention_Rate_Status}</li>
                            <li>{Variables?.High_Impact_Program}</li>
                            <li>{Variables?.Emerging_Concern}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Strategic Focus Areas: </b></li>
                        <ul>
                            <li>{Variables?.Recommended_Focus}</li>
                            <li>{Variables?.Strategic_Justification}</li>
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

export default ExecutiveSummarySE;