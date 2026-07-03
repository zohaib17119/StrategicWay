import Styles from "./styles.module.scss"

const AppendixAAI = ({ Variables }) => {
    console.log("12345678910", Variables)
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>
                <div>
                    <ul>
                        <li>High-Volume Industry Keywords:</li>
                        <ul>
                            <li>{Variables?.Focus1}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Brand-Specific Query Clusters:</li>
                        <ul>
                            <li>{Variables?.Focus2}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Keyword Trends by Seasonality:</li>
                        <ul>
                            <li>{Variables?.Focus3}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Low-Competition Opportunity Keywords:</li>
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

export default AppendixAAI;