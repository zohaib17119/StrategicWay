import Styles from "./styles.module.scss"

const AppendixDAI = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>     
                <div>
                    <ul>
                        <li>Trend Forecasts (6–12 Months)</li>
                        <ul>
                            <li>{Variables?.Focus1}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Industry Behavioral Shifts</li>
                        <ul>
                            <li>{Variables?.Focus2}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Consumer Sentiment Trends</li>
                        <ul>
                            <li>{Variables?.Focus3}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Emerging AI Content Patterns</li>
                        <ul>
                            <li>{Variables?.Focus4}</li>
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

export default AppendixDAI;