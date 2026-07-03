import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const Banner = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/qandabanner.png"
const QnAFS = ({ Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.QandALine}>
                <h4>
                    <TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} />
                </h4>
            </div>
            <div className={Styles.QandALContent}>
                <div className={Styles.QandAImg}>
                    <img fetchPriority="high" decoding="async"src={Banner} alt="QandA Img" />
                </div>
                <div className={Styles.QandAMain}>

                    <h2 className={Styles.HeadingTitle}>
                        <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                    </h2>

                    <div className={Styles.QandAMainList}>
                        <ul>
                            <li><b>Topics for Discussion: </b> <TooltipCustom content={Variables?.QATopics} icon={<span>{Variables?.QATopics}</span>} /></li>
                            <li><b>Stakeholders Needed: </b> <TooltipCustom content={Variables?.Departmental_Stakeholders} icon={<span>{Variables?.Departmental_Stakeholders}</span>} /> <TooltipCustom content={Variables?.DepartmentalStakeholders} icon={<span>{Variables?.DepartmentalStakeholders}</span>} /></li>
                            <li><b>Action Items: </b> <TooltipCustom content={Variables?.Follow_Up_Actions} icon={<span>{Variables?.Follow_Up_Actions}</span>} /></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default QnAFS;