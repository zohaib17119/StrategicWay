import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"

const LeveragingAlliancesME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.PeopleStrategy} ${Styles.StrategicMarketME} `}>
                <div className={Styles.wrap}>
                    <div className={Styles.child}>
                        <h4>Strategic Ally:  </h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Strategic_Ally} icon={<span>{Variables?.Strategic_Ally}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.child} style={{marginLeft:'5cqw'}}>
                        <h4>Role in Entry:  </h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Role_in_Entry} icon={<span>{Variables?.Role_in_Entry}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.child} style={{marginLeft:'5cqw',gap:'6cqw'}}>
                        <h4>Value Exchange </h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Value_Exchange} icon={<span>{Variables?.Value_Exchange}</span>} /></li>
                        </ul>
                    </div>
                    <div className={Styles.child} style={{marginLeft:'5cqw',gap:'4.4cqw'}}>
                        <h4>Market Advantage </h4>
                        <ul>
                            <li><TooltipCustom content={Variables?.Market_Advantage} icon={<span>{Variables?.Market_Advantage}</span>} /></li>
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

export default LeveragingAlliancesME;