import Styles from "./styles.module.scss"
const TheFinancialB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.thestretegic} ${Styles.TheProblemB}  ${Styles.AutomatingWhat} ${Styles.OperationalExcellence} ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--black)' }}>
                                Cost Breakdown
                             </h3>
                            <h4 style={{ backgroundColor: 'var(--playerTableRowColor)'}}>
                                {Variables?.Capex_And_Opex}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--black)' }}>
                                Benefits Timeline
                            </h3>
                            <h4 style={{ backgroundColor: 'var(--playerTableRowColor)'}}>
                                {Variables?.Financial_Realization_Chart}
                            </h4>
                        </div>
                    </div>
                    <div className={Styles.ChildBox}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{ backgroundColor: 'var(--black)'}} > 
                                Payback Period
                            </h3>
                            <h4 style={{ backgroundColor: 'var(--playerTableRowColor)'}}>
                                {Variables?.Breakeven_And_NPV}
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
export default TheFinancialB;