import Styles from "./styles.module.scss"

const ExecutiveSummaryCM = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer}`}>     
                <div>
                    <ul>
                        <li><b>Market Insight: </b> {Variables?.Market_Insight} </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Customer Insight: </b> {Variables?.Customer_Insight} </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Competitive Insight: </b> {Variables?.Competitive_Insight} </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Strategic Imperative: </b> {Variables?.Strategic_Imperative} </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Execution Focus: </b> {Variables?.Execution_Focus} </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Summary Statement: </b> {Variables?.Summary_Statement} </li>
                    </ul>
                </div>
                
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ExecutiveSummaryCM;