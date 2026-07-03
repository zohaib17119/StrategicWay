import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const AreWeME = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.AreWeME} ${Styles.GoToMarketCM} ${Styles.StrategicQuestionsCM}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle}>
                                <ul>
                                    <li>Strategic Alignment:
                                        <ul>
                                            <li><TooltipCustom content={Variables?.Strategic_Alignment} icon={<span>{Variables?.Strategic_Alignment}</span>} /></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle}>
                                <ul>
                                    <li>Operational Setup Complete:
                                        <ul>
                                            <li><TooltipCustom content={Variables?.Operational_Setup} icon={<span>{Variables?.Operational_Setup}</span>} /></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle}>
                                <ul>
                                    <li>Legal/Regulatory Clearances: 
                                        <ul>
                                            <li><TooltipCustom content={Variables?.Legal_Clearances} icon={<span>{Variables?.Legal_Clearances}</span>} /></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>    
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle}>
                                <ul>
                                    <li>Metrics Defined: 
                                        <ul>
                                            <li><TooltipCustom content={Variables?.Metrics_Defined} icon={<span>{Variables?.Metrics_Defined}</span>} /></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>    
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4><TooltipCustom content={Variables?.Client_Name} icon={<span>{Variables?.Client_Name}</span>} /></h4>
            </div>
        </div>
    )
}
export default AreWeME;