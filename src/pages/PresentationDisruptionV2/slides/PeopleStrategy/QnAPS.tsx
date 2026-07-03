import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const Banner = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/qandabanner.png"
const QnAPS = ({ Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.QandALine}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
            <div className={Styles.QandALContent}>
                <div className={Styles.QandAImg}>
                    <img src={Banner} alt="QandA Img" />
                </div>
                <div className={Styles.QandAMain}>

                    <h2 className={Styles.HeadingTitle}>Q&A / Discussion</h2>

                    <div className={Styles.QandAMainList}>
                        <ul>
                            <li><TooltipCustom content={Variables?.Topic1} icon={<span><b>Suggested Topics: </b> {Variables?.Topic1} {Variables?.Topic2} {Variables?.Topic3} {Variables?.Topic4}</span>} /></li>
                            <li><TooltipCustom content={Variables?.QA_Prompt} icon={<span><b>Interaction Prompt: </b> {Variables?.QA_Prompt}</span>} /></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default QnAPS;