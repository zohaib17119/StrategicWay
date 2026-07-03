import Styles from "./styles.module.scss"

const AppendixCAI = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>     
                <div>
                    <ul>
                        <li>AI Engine Evaluation Criteria</li>
                        <ul>
                            <li>{Variables?.Focus1}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Brand Ranking Algorithms</li>
                        <ul>
                            <li>{Variables?.Focus2}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Sample Query Testing Outputs</li>
                        <ul>
                            <li>{Variables?.Focus3}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Comparative Platform Insights (e.g., ChatGPT, Gemini, Claude) </li>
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

export default AppendixCAI;