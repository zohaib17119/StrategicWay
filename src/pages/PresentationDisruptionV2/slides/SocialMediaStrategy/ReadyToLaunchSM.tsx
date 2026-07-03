import Styles from "./styles.module.scss"
import { GiCheckMark } from "react-icons/gi";

const ReadyToLaunchSM = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.ReadyToLaunchSM} ${Styles.GoToMarketCM} ${Styles.StrategicQuestionsCM}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{gap:'4cqw'}}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}}>
                            <div className={`${Styles.check} `}>
                                <GiCheckMark />
                            </div>
                            <div>
                                <h3 >
                                    Core Assets Complete:
                                </h3>
                                <h4>
                                 {Variables.Core_Assets_Complete}
                                </h4>
                            </div>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'#1e70a0'}}>
                            <div className={`${Styles.check} `}>
                                <GiCheckMark style={{color:'#1e70a0'}} />
                            </div>
                                <h3 >
                                    Team Confirmations
                                </h3>
                                <h4>
                                    {Variables.Team_Confirmations}
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--primary)'}}>
                            <div className={`${Styles.check} `}>
                                <GiCheckMark  style={{color:'var(--primary)'}} />
                            </div>
                                <h3 >
                                    Analytics Set
                                </h3>
                                <h4>
                                    {Variables.Analytics_Set}
                                </h4>
                            </div>
                        </div>    
                    </div>
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}
export default ReadyToLaunchSM;