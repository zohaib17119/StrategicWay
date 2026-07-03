import Styles from "./styles.module.scss"
const backup = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/backup.png"

const BackupPlansSF = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.BackupPlansSF}  `}>
                <div className={Styles.wrap}>
                    <div className={`${Styles.child} ${Styles.left}`}>
                        <div className={`${Styles.imgSection}`}>
                            <img fetchPriority="high" decoding="async"src={backup} alt="backup" />
                            <h4 className={`${Styles.first} ${Styles.position}`}> {Variables?.Base_Case_Probability} </h4>
                            <h4 className={`${Styles.second} ${Styles.position}`}> {Variables?.Upside_Probability} </h4>
                            <h4 className={`${Styles.third} ${Styles.position}`}> {Variables?.Downside_Probability} </h4>
                        </div>
                    </div>
                    <div className={`${Styles.child} ${Styles.ridgt}`}>
                        <div className={`${Styles.content} ${Styles.contentFisrt}`}>
                            <h4>Base Case </h4>
                            <ul className={`${Styles.globalScrollBar}`}>
                                <li>Outcome: {Variables?.Base_Case_Outcome} </li>
                                <li>Salary: {Variables?.Base_Case_Salary} </li>
                                <li>Requirements/Drivers: {Variables?.Base_Case_Requirements} </li>
                            </ul>
                        </div>
                        <div className={`${Styles.content} ${Styles.contentSecond}`}>
                            <h4>Upside Case  </h4>
                            <ul className={`${Styles.globalScrollBar}`}>
                                <li>Outcome: {Variables?.Upside_Outcomes} </li>
                                <li>Salary: {Variables?.Upside_Salary} </li>
                                <li>Requirements/Drivers: {Variables?.Upside_Triggers} + {Variables?.Upside_Actions} </li>
                            </ul>
                        </div>
                        <div className={`${Styles.content} ${Styles.contentThird}`}>
                            <h4>Downside Case </h4>
                            <ul className={`${Styles.globalScrollBar}`}>
                                <li>Outcome: {Variables?.Backup_Plan} in {Variables?.Alternative_Industry} </li>
                                <li>Salary: {Variables?.Base_Case_Salary} / {Variables?.Upside_Salary}*</li>
                                <li>Requirements/Drivers: {Variables?.Downside_Issues} → {Variables?.Alternative_Advantage}</li>
                            </ul>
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

export default BackupPlansSF;