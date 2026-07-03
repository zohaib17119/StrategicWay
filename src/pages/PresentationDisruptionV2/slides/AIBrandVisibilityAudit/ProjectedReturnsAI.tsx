import Styles from "./styles.module.scss"

const ProjectedReturnsAI = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>     
                <div>
                    <ul>
                        <li>Total Cost of Execution:</li>
                        <ul>
                            <li>{Variables?.CostTotal}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Expected Revenue Gains:</li>
                        <ul>
                            <li>{Variables?.RevenueTotal}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>ROI Ratio:</li>
                        <ul>
                            <li>{Variables?.ROIRatio}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Strategic Upside (Non-Monetary):</li>
                        <ul>
                            <li>{Variables?.StrategicBenefits}</li>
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

export default ProjectedReturnsAI;