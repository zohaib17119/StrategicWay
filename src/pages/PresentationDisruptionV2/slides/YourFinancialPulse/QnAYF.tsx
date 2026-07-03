import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const Banner = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/qandabanner.png"
const QnAYF = ({ Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.QandALine}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
            <div className={Styles.QandALContent}>
                <div className={Styles.QandAImg}>
                    <img fetchPriority="high" decoding="async"src={Banner} alt="QandA Img" />
                </div>
                <div className={Styles.QandAMain}>
                    <h2 className={Styles.HeadingTitle}>Questions?</h2>
                    <h3>Ask me anything about your numbers.</h3>
                     <div className={`${Styles.QandAMainList} ${Styles.globalScrollBar}`}>
                        <ul>
                            <li><TooltipCustom content={Variables?.NextBriefingDate} icon={<span>{Variables?.NextBriefingDate}</span>} /></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default QnAYF;