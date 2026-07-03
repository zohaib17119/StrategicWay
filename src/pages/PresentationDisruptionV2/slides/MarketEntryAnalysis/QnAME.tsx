import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

// Q&A / Questions & Alignment Discussion
// Adding scroll to the QandAMainList content

const Banner = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/qandabanner.png"

const QnAME = ({ Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.QandALine}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
            <div className={Styles.QandALContent}>
                <div className={Styles.QandAImg}>
                    <img fetchPriority="high" decoding="async" src={Banner} alt="QandA Img" />
                </div>
                <div className={Styles.QandAMain}>
                    <h2 className={Styles.HeadingTitle}>Questions & Alignment Discussion</h2>
                    <div className={`${Styles.QandAMainList} ${Styles.QandAScrollable}`}>
                        <h3>Discussion Anchor</h3>
                        <h4><TooltipCustom content={Variables?.Discussion_Anchor} icon={<span>{Variables?.Discussion_Anchor}</span>} /></h4>
                    </div>
                    <h5>Prepared By: Robi, your AI Management Consultant™</h5>
                </div>
            </div>
        </div>
    )
}
export default QnAME;