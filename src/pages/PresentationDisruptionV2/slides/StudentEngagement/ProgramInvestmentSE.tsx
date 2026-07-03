import Styles from "./styles.module.scss"
const ProgramInvestmentSE = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.WeatherAndClimate} ${Styles.WhatMustSB}   ${Styles.thestretegic}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}}>
                                High ROI Program
                             </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li>{Variables?.Program_Name}</li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}}>
                                Low ROI Program
                            </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li>{Variables?.Total_Cost}</li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}} > 
                                Cost per Student Retained
                            </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li>{Variables?.Measured_Impact}</li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}} >
                                Reinvestment Recommendation
                            </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li>{Variables?.Cost_Efficiency_Insight}</li>
                                </ul>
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
export default ProgramInvestmentSE;