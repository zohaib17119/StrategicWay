import Styles from "./styles.module.scss"
import { GiCheckMark } from "react-icons/gi";

const StrategicRecommendationsSummarySE = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}  ${Styles.ProactiveRisk}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.StrategicRecommendationsSummarySE} ${Styles.ReadyToLaunchSM} ${Styles.GoToMarketCM} ${Styles.StrategicQuestionsCM}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle}>
                            <div className={`${Styles.check} `}>
                                <GiCheckMark />
                            </div>
                            <div>
                                <ul>
                                    <li>Theme 1 Summary: 
                                        <ul>
                                            <li>{Variables?.Inclusive_Engagement_Tactic}</li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle}>
                            <div className={`${Styles.check} `}>
                                <GiCheckMark />
                            </div>
                            <div>
                                <ul>
                                    <li>Theme 2 Summary 
                                        <ul>
                                            <li>{Variables?.Inclusive_Engagement_Tactic}</li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle}>
                            <div className={`${Styles.check} `}>
                                <GiCheckMark />
                            </div>
                            <div>
                                <ul>
                                    <li>Theme 3 Summary 
                                        <ul>
                                            <li>{Variables?.Communication_Sequence_Upgrade}</li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle}>
                            <div className={`${Styles.check} `}>
                                <GiCheckMark />
                            </div>
                            <div>
                                <ul>
                                    <li>Theme 4 Summary 
                                        <ul>
                                            <li>{Variables?.Staff_Enablement_Tactic}</li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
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
export default StrategicRecommendationsSummarySE;