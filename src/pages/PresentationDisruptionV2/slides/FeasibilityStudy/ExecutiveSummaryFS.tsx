import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const ExecutiveSummaryFS = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>
                    <TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} />
                </h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.BulletContainerMB}`}>     
                <div>
                    <ul className="mb-1">
                        <li><b>Key Findings: </b> <TooltipCustom content={Variables?.Key_Findings} icon={<span>{Variables?.Key_Findings}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><b>Recommendation: </b> <TooltipCustom content={Variables?.Recommendation} icon={<span>{Variables?.Recommendation}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul className="mb-1">
                        <li><b>Strategic Drivers: </b> <TooltipCustom content={Variables?.Critical_Success_Factors} icon={<span>{Variables?.Critical_Success_Factors}</span>} /></li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>
                    <TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} />
                </h4>
            </div>
        </div>
    )
}

export default ExecutiveSummaryFS;