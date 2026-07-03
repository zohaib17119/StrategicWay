import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const ImplementationRoadmap = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.CustomerBulletContainer}`}>
                <div>
                    <ul>
                        <li><TooltipCustom content={Variables?.Action_Plan} icon={<span>{Variables?.Action_Plan}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><TooltipCustom content={Variables?.Execution_Dependencies} icon={<span>{Variables?.Execution_Dependencies}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><TooltipCustom content={Variables?.Ownership_Matrix} icon={<span>{Variables?.Ownership_Matrix}</span>} /></li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default ImplementationRoadmap;