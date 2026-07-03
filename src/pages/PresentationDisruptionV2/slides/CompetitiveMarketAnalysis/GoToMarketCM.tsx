import Styles from "./styles.module.scss"
const GoToMarketCM = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain} ${Styles.ProactiveRisk}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.GoToMarketCM} ${Styles.StrategicQuestionsCM}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} >
                                <h3 >
                                    Channel Leader:
                                </h3>
                                <h4>
                                    {Variables?.Channel_Leader}
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} >
                                <h3 >
                                    Channel Risk:
                                </h3>
                                <h4>
                                    {Variables?.Channel_Risk}
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} >
                                <h3 >
                                    Customer Access Insight:
                                </h3>
                                <h4>
                                    {Variables?.Customer_Access_Insight}
                                </h4>
                            </div>
                        </div>    
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} >
                                <h3 >
                                    Strategic Suggestion:
                                </h3>
                                <h4>
                                    {Variables?.Strategic_Suggestion}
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
export default GoToMarketCM;