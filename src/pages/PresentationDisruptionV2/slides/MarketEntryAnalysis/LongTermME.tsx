import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const LongTermME = ({ Variables }) => {
    return (
        <div className={`${Styles.slideMain}`}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.GoToMarketCM} ${Styles.StrategicQuestionsCM}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxOne}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                                <h3 >
                                    Exit Scenario 1:
                                </h3>
                                <h4>
                                    {Variables?.Exit_Scenario_1}
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxTwo}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                                <h3 >
                                    Exit Trigger:
                                </h3>
                                <h4>
                                    {Variables?.Exit_Trigger}
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxThree}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                                <h3 >
                                    Contingency Plan:
                                </h3>
                                <h4>
                                    {Variables?.Contingency_Plan}
                                </h4>
                            </div>
                        </div>    
                    </div>
                    <div className={`${Styles.ChildBox} ${Styles.ChildBoxFour}`}>
                        <div className={`${Styles.ChildBoxBulletWrap} `} >
                            <div className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--playerTableRowColor)'}}>
                                <h3 >
                                    Strategic Rationale:
                                </h3>
                                <h4>
                                    {Variables?.Strategic_Rationale}
                                </h4>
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
export default LongTermME;