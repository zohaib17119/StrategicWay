import { GiCheckMark } from "react-icons/gi";
import Styles from "./styles.module.scss"

const RecommendationsNextSE = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.ReadyToLaunchSM} ${Styles.RecommendationsNextSE} ${Styles.GoToMarketCM} ${Styles.StrategicQuestionsCM}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{gap:'1cqw'}}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}}>
                                <div className={`${Styles.check}`}>
                                    <GiCheckMark style={{color:'var(--secondary)'}}/>
                                </div>
                                <div>
                                    <ul>
                                        <li>Recommendation 1:
                                            <ul>
                                                <li>{Variables?.Recommendation_1}</li>
                                            </ul>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'#1e70a0'}}>
                                <div className={`${Styles.check} `}>
                                    <GiCheckMark style={{color:'#1e70a0'}}/>
                                </div>
                                <div>
                                        <ul>
                                            <li>Recommendation 2:
                                                <ul>
                                                    <li>{Variables?.Recommendation_2}</li>
                                                </ul>
                                            </li>
                                        </ul>
                                    </div>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--primary)'}}>
                                <div className={`${Styles.check} `}>
                                    <GiCheckMark style={{color:'var(--primary)'}}/>
                                </div>
                                <div>
                                    <ul>
                                        <li>Recommendation 3:
                                            <ul>
                                                <li>{Variables?.Recommendation_3}</li>
                                            </ul>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--black)'}}>
                                <div className={`${Styles.check} `}>
                                    <GiCheckMark style={{color:'var(--black)'}}/>
                                </div>
                                <div>
                                    <ul>
                                        <li>Recommendation 4:
                                            <ul>
                                                <li>{Variables?.Recommendation_4}</li>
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
export default RecommendationsNextSE;