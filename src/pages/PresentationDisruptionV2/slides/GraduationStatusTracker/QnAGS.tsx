import Styles from "./styles.module.scss"
const Banner = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/qandabanner.png"
const QnAGS = ({ Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.QandALine}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
            <div className={Styles.QandALContent}>
                <div className={Styles.QandAImg}>
                    <img fetchPriority="high" decoding="async"src={Banner} alt="QandA Img" />
                </div>
                <div className={Styles.QandAMain}>
                    <h2 className={Styles.HeadingTitle}>Questions & Discussion</h2>
                    <div className={Styles.QandAMainList}>
                            <h3>Ask a Question</h3>
                            <h4>{Variables?.Question_Submission}</h4>
                    </div>
                    <div className={Styles.QandAMainList}>
                            <h3>Advisor Contact</h3>
                            <h4>{Variables?.Advisor_Contact}</h4>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default QnAGS;