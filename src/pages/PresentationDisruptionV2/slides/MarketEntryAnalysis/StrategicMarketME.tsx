import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const StrategicMarketME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy} ${Styles.StrategicMarketME} `}>
                <div className={Styles.wrap}>
                    <div className={Styles.child}>
                        <h4>Objective 1  </h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Objective_1} icon={<span>{Variables?.Objective_1}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.child}>
                        <h4>Objective 2  </h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Objective_2} icon={<span>{Variables?.Objective_2}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.child}>
                        <h4>Objective 3  </h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Objective_3} icon={<span>{Variables?.Objective_3}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.child}>
                        <h4>Objective 4  </h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Objective_4} icon={<span>{Variables?.Objective_4}</span>} /></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}

export default StrategicMarketME;