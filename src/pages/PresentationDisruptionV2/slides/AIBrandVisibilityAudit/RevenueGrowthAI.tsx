import Styles from "./styles.module.scss"

const RevenueGrowthAI = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>     
                <div>
                    <ul>
                        <li>Incremental Revenue:</li>
                        <ul>
                            <li>{Variables?.RevenueLift}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Conversion Rate Gains:</li>
                        <ul>
                            <li>{Variables?.ConversionDelta}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Traffic Growth From AI Channels</li>
                        <ul>
                            <li>{Variables?.TrafficGains}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>High-Intent Buyer Reach: </li>
                        <ul>
                            <li>{Variables?.IntentGrowth}</li>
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

export default RevenueGrowthAI;