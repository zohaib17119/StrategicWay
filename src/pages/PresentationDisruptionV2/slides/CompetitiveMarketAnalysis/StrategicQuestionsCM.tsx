import Styles from "./styles.module.scss"
const StrategicQuestionsCM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.StrategicQuestionsCM}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={`${Styles.questionMark} `}>
                                <h2>?</h2>
                            </div>
                            <div className={Styles.ChildBoxTitle} style={{ backgroundColor: '#47657f' }}>
                                <h3 >
                                    Growth Question
                                </h3>
                                <h4>
                                    {Variables?.Growth_Question}
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={`${Styles.questionMark} `}>
                                <h2>?</h2>
                            </div>
                            <div className={Styles.ChildBoxTitle} style={{ backgroundColor: '#1e70a0de' }}>
                                <h3 >
                                    Positioning Question
                                </h3>
                                <h4>
                                    {Variables?.Positioning_Question}
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={`${Styles.questionMark} `}>
                                <h2>?</h2>
                            </div>
                            <div className={Styles.ChildBoxTitle} style={{ backgroundColor: '#2394aed4' }}>
                                <h3 >
                                    Customer Question
                                </h3>
                                <h4>
                                    {Variables?.Customer_Question}
                                </h4>
                            </div>
                        </div>    
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={`${Styles.questionMark} `}>
                                <h2>?</h2>
                            </div>
                            <div className={Styles.ChildBoxTitle} style={{ backgroundColor: '#000000c7' }}>
                                <h3 >
                                    Differentiation Question
                                </h3>
                                <h4>
                                    {Variables?.Differentiation_Question}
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
export default StrategicQuestionsCM;