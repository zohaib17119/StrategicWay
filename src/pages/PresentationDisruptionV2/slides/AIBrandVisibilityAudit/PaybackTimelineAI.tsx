import Styles from "./styles.module.scss"

const PaybackTimelineAI = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>     
                <div>
                    <ul>
                        <li>Break-Even Month:</li>
                        <ul>
                            <li>{Variables?.BreakEvenDate}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Monthly Revenue vs. Spend Timeline</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Cumulative ROI Curve</li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Risk Adjusted Payback:</li>
                        <ul>
                            <li>{Variables?.RiskBuffer}</li>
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

export default PaybackTimelineAI;