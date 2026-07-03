import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const TargetMarketME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.WeatherAndClimate} ${Styles.WhatMustSB}   ${Styles.thestretegic}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}}>
                                Target Profile
                             </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Target_Profile} icon={<span>{Variables?.Target_Profile}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}}>
                                Decision Drivers
                            </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Decision_Drivers} icon={<span>{Variables?.Decision_Drivers}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}} > 
                                Current Alternatives
                            </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Current_Alternatives} icon={<span>{Variables?.Current_Alternatives}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)'}} >
                                Urgency Signal
                            </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Urgency_Signal} icon={<span>{Variables?.Urgency_Signal}</span>} /></li>
                                </ul>
                            </h4>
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
export default TargetMarketME;