import Styles from "./styles.module.scss"

const StrategicInvestmentAI = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>     
                <div>
                    <ul>
                        <li>Team Resources:</li>
                        <ul>
                            <li>{Variables?.TeamSpend}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Platform/Tooling: </li>
                        <ul>
                            <li>{Variables?.TechSpend}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Content Development</li>
                        <ul>
                            <li>{Variables?.ContentSpend}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>Total Estimated Budget: </li>
                        <ul>
                            <li>{Variables?.TotalInvestment}</li>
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

export default StrategicInvestmentAI;