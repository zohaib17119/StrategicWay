import Styles from "./styles.module.scss"
const TheProblemB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.TheProblemB}  ${Styles.AutomatingWhat} ${Styles.OperationalExcellence} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }}>
                                Business Problem
                             </h3>
                            <h4>
                                {Variables?.Current_State_Issue}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)' }}>
                                Impact Assessment
                            </h3>
                            <h4>
                                {Variables?.What_It_Costs_Or_Hinders}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--secondary)'}} > 
                                Urgency Indicators
                            </h3>
                            <h4>
                                {Variables?.Time_Sensitive_Triggers_Or_Stakeholder_Impact}
                            </h4>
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
export default TheProblemB;