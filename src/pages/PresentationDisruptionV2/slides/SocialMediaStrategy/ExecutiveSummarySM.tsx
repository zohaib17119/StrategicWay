import Styles from "./styles.module.scss"

const ExecutiveSummarySM = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>     
                <div>
                    <ul>
                        <li><b>Strategic Opportunity:</b></li>
                        <ul>
                            <li>{Variables?.Strategic_Opportunity}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Vision Summary: </b></li>
                        <ul>
                            <li>{Variables?.Vision_Summary}</li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><b>Key Components:</b></li>
                        <ul>
                            <li>{Variables?.Key_Components}</li>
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

export default ExecutiveSummarySM;