import Styles from "./styles.module.scss"

const OperationalRecommendationsSE = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.ReadyToLaunchSM} ${Styles.GoToMarketCM} ${Styles.StrategicQuestionsCM}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap} style={{gap:'1cqw'}}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}}>
                                <div className={`${Styles.check}`} style={{width:'16cqw'}}>
                                    <h3 style={{color:'var(--secondary)'}}>Quick Win</h3>
                                </div>
                                <div>
                                    <h3> {Variables.One_Action_To_Deploy_This_Week}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'#1e70a0'}}>
                                <div className={`${Styles.check} `} style={{width:'16cqw'}}>
                                    <h3 style={{color:'#1e70a0'}}>30-Day Focus</h3>
                                </div>
                                <div>
                                    <h3> {Variables.Term_Project_or_Improvement}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--primary)'}}>
                                <div className={`${Styles.check} `} style={{width:'16cqw'}}>
                                    <h3 style={{color:'var(--primary)'}}>60-Day Step</h3>
                                </div>
                                <div>
                                    <h3> {Variables.Mid_Term_Initiative}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`} >
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--black)'}}>
                                <div className={`${Styles.check} `} style={{width:'16cqw'}}>
                                    <h3 style={{color:'var(--black)'}}>90-Day Target</h3>
                                </div>
                                <div>
                                    <h3> {Variables.Longer_Term_Milestone}</h3>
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
export default OperationalRecommendationsSE;