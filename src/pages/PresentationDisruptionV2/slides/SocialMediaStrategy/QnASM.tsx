import Styles from "./styles.module.scss"
const Banner = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/qandabanner.png"
const QnASM = ({ Variables}) => {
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
                        <ul>
                            <li><b>Topics for Discussion: </b> {Variables?.Questions_And_Discussion}</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default QnASM;