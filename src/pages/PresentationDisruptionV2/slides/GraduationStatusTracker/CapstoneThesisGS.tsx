import Styles from "./styles.module.scss"
const CapstoneThesisGS = ({ Variables }) => {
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
                                Status
                             </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li>{Variables?.Status}</li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}}>
                                Advisor
                            </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li>{Variables?.Advisor}</li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}} > 
                                Target Completion
                            </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li>{Variables?.Target_Completion}</li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}} >
                                Milestones Met
                            </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li>{Variables?.Milestones_Met}</li>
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
export default CapstoneThesisGS;