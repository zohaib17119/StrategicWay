import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const MarketOpportunityME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.WeatherAndClimate} ${Styles.WhatMustSB}   ${Styles.thestretegic}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)',clipPath: 'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)'}}>
                                TAM / SAM / SOM
                             </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Market_Size} icon={<span>{Variables?.Market_Size}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)' ,clipPath: 'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)'}}>
                                Growth Forecast
                            </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Growth_Forecast} icon={<span>{Variables?.Growth_Forecast}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)',clipPath: 'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)'}} > 
                                Market Driver
                            </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Market_Driver} icon={<span>{Variables?.Market_Driver}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} style={{backgroundColor:'var(--secondary)',clipPath: 'polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)'}} >
                                Constraint or Limitation
                            </h3>
                            <h4 style={{backgroundColor:'var(--white)',border:'0.2cqw solid gray'}}>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Constraint} icon={<span>{Variables?.Constraint}</span>} /></li>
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
export default MarketOpportunityME;