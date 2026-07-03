import Styles from "./styles.module.scss"

const AppendixEAI = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.AssessmentAndOpportunity} ${Styles.globalScrollBar}`}>     
                <div>
                    <ul>
                        <li>Case Studies from AI Visibility Leaders</li>
                        <li>Recommended Content Types & Formats </li>
                        <li>Strategic Timing Insights </li>
                        <li>AEO Optimization Tactics </li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default AppendixEAI;