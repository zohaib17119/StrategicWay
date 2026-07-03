import Styles from "./styles.module.scss"
const Banner = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/qandabanner.png"

const QnA = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.QandALine}></div>
            <div className={Styles.QandALContent}>
                <div className={Styles.QandAImg}>
                    <img fetchPriority="high" decoding="async"src={Banner} alt="QandA Img" />
                </div>
                <div className={Styles.QandAMain}>

                    <h2 className={Styles.HeadingTitle}>{Variables?.Title}</h2>

                    <div className={Styles.QandAMainList}>
                        <h2>Last-Minute Checkpoints:</h2>
                        <ul>
                            <li>Who you're meeting & their key interests.</li>
                            <li>Key differentiators vs. competitors.</li>
                            <li>Primary business challenges & our alignment.</li>
                        </ul>
                    </div>
                </div>
            </div>
            

            <div className={Styles.BottomContainer} style={{borderTop: 'none'}}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>

    )
}
export default QnA;