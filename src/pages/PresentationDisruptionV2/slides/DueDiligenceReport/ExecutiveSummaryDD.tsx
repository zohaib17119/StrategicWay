import Styles from "./styles.module.scss"

const ExecutiveSummaryDD = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.ExecutiveSummaryDD}`}>     
                <div>
                    <ul>
                        <li>
                            <b>Business Attractiveness: </b>
                            <ul>
                                <li>{Variables?.Overall_Strategic_Positioning}</li>
                            </ul>
                        </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>
                            <b>Market Potential:  </b>
                            <ul>
                                <li>{Variables?.Market_Growth_or_Concentration}</li>
                            </ul>
                        </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>
                            <b>Financial Health:</b>
                            <ul>
                                <li>{Variables?.Profitability_Liquidity_Debt}</li>
                            </ul>
                        </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>
                            <b>Key Risk Area:</b>
                            <ul>
                                <li>{Variables?.Legal_Financial_or_Operational_Concern}</li>
                            </ul>
                        </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li>
                            <b>Deal Viability Rating:</b>
                            <ul>
                                <li>{Variables?.Go_or_No_Go_Indicator}</li>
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

export default ExecutiveSummaryDD;