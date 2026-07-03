import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const GoToMarketME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy}  `}>
                <h4>Channels: </h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Channel_Strategy} icon={<span>{Variables?.Channel_Strategy}</span>} /></li>
                </ul>
                <h4>Messaging: </h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Messaging_Strategy} icon={<span>{Variables?.Messaging_Strategy}</span>} /></li>
                </ul>
                <h4>Activation:</h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Launch_Plan} icon={<span>{Variables?.Launch_Plan}</span>} /></li>
                </ul>
                <h4>Support Infrastructure: </h4>
                <ul>
                    <li><TooltipCustom content={Variables?.Sales_Enablement} icon={<span>{Variables?.Sales_Enablement}</span>} /></li>
                </ul>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}

export default GoToMarketME;