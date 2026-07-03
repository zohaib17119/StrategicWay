import Styles from "./styles.module.scss"

const ExecutiveSummaryFP = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.ExecutiveSummaryFP}`}>     
                <div>
                    <ul>
                        <li>
                            <b>Financial Health Overview: </b>
                            <ul>
                                <li>{Variables?.FinancialOverview}</li>
                            </ul>
                        </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>
                            <b>Opportunities: </b>
                            <ul>
                                <li>{Variables?.Opportunities}</li>
                            </ul>
                        </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>
                            <b>Scenario Analysis: </b>
                            <ul>
                                <li>{Variables?.ScenarioAnalysis}</li>
                            </ul>
                        </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>
                            <b>Recommendations: </b>
                            <ul>
                                <li>{Variables?.Recommendations}</li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ExecutiveSummaryFP;