import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const CustomerExperience = ({Variables}) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.CustomerBulletContainer}`}>     
                <div>
                    <ul>
                        <li><TooltipCustom content={Variables?.Customer_Journey_Stages} icon={<span>Key journey stages: {Variables?.Customer_Journey_Stages}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><TooltipCustom content={Variables?.Engagement_Model} icon={<span>Engagement tactics by stage: {Variables?.Engagement_Model}</span>} /></li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li><TooltipCustom content={Variables?.CX_Metrics} icon={<span>Experience KPIs: {Variables?.CX_Metrics}</span>} /></li>
                    </ul>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default CustomerExperience;