import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const RiskAndMitagations = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.CustomerBulletContainer}`}>     
                <div>
                    <ul>
                        <li><TooltipCustom content={Variables?.Risk_List} icon={<span>Key risks: {Variables?.Risk_List}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><TooltipCustom content={Variables?.Risk_Matrix} icon={<span>Impact & likelihood: {Variables?.Risk_Matrix}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><TooltipCustom content={Variables?.Contingency_Plans} icon={<span>Impact & likelihood: {Variables?.Contingency_Plans}</span>} /></li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default RiskAndMitagations;