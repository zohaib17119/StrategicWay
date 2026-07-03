import Styles from "./styles.module.scss"
const arrow = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/preperation.png"

const PreparingforSF = ({ Variables, VisualExplanation }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PreparingforSF}`}>
                <div className={Styles.wrap}>
                    <div className={`${Styles.left} ${Styles.globalScrollBar}`}>
                        <div className={`${Styles.list} ${Styles.listyellow}`}>
                            <h4>High Risk 1</h4>
                            <ul>
                                <li><span>High Risk 1: </span> {Variables.High_Risk_1}</li>
                                <li><span>Description: </span> {Variables.Risk_1_Description}</li>
                                <li><span>Probability: </span> {Variables.Risk_1_Probability}</li>
                                <li><span>Impact: </span> {Variables.Risk_1_Impact}</li>
                                <li><span>Solutions: </span> {Variables.Risk_1_Solutions}</li>
                                <li><span>Backup: </span>{Variables.Risk_1_Backup}</li>
                            </ul>
                        </div>
                        <div className={`${Styles.list} ${Styles.listyellow}`}>
                            <h4>High Risk 2</h4>
                            <ul>
                                <li><span>High Risk 2:</span> {Variables.High_Risk_2}</li>
                                <li><span>Description:</span> {Variables.Risk_2_Description}</li>
                                <li><span>Probability:</span> {Variables.Risk_2_Probability}</li>
                                <li><span>Impact:</span> {Variables.Risk_2_Impart}</li>
                                <li><span>Solutions:</span> {Variables.Risk_2_Solutions}</li>
                            </ul>
                        </div>
                        <div className={`${Styles.list} ${Styles.listred}`}>
                            <h4>Medium Risk 1</h4>
                            <ul>
                                <li><span>Medium Risk 1:</span>{Variables.Medium_Risk_1}</li>
                                <li><span>Solutions:</span>{Variables.Medium_Risk_1_Solutions}</li>
                            </ul>
                        </div>
                        <div className={`${Styles.list} ${Styles.listred}`}>
                            <h4>Medium Risk 2</h4>
                            <ul>
                                <li><span>Medium Risk 2:</span>{Variables.Medium_Risk_2}</li>
                                <li><span>Solutions:</span>{Variables.Medium_Risk_2_Solutions}</li>
                            </ul>
                        </div>
                        <div className={`${Styles.list} ${Styles.listend}`}>
                            <ul>
                                <li>{Variables.Monitoring_Tools}</li>
                            </ul>
                        </div>
                    </div>
                    <div className={`${Styles.right}`}>
                        <div className={Styles.Image}>
                            <img fetchPriority="high" decoding="async"src={`https://quickchart.io/chart?width=500&height=500&c=${JSON.stringify(VisualExplanation)}`} alt="arrow" />
                        </div>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default PreparingforSF;