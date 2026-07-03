import Styles from "./styles.module.scss"
const MarketOverviewCM = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.StrategicQuestionsCM}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }}>
                                <h3 >
                                    TAM/SAM/SOM Estimate
                                </h3>
                                <h4>
                                    {Variables?.Market_Size_Estimate}
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{ backgroundColor: '#1e70a0' }}>
                                <h3 >
                                    Growth Rate
                                </h3>
                                <h4>
                                    {Variables?.Growth_Rate}
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--primary)' }}>
                                <h3 >
                                    Key Growth Driver
                                </h3>
                                <h4>
                                    {Variables?.Key_Growth_Driver}
                                </h4>
                            </div>
                        </div>    
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--black)' }}>
                                <h3 >
                                    Barrier or Constraint
                                </h3>
                                <h4>
                                    {Variables?.Barrier_Constraint}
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
export default MarketOverviewCM;