import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const BringingTheME = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}><TooltipCustom content={Variables?.Title} icon={<span>{Variables?.Title}</span>} /></h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.WeatherAndClimate} ${Styles.WhatMustSB}   ${Styles.thestretegic}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >
                                Localization Priority
                             </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Localization_Priority} icon={<span>{Variables?.Localization_Priority}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >
                                Community Engagement
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Community_Engagement} icon={<span>{Variables?.Community_Engagement}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} > 
                                Sales Activation
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Sales_Activation} icon={<span>{Variables?.Sales_Activation}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}  >
                                Market Signal
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Market_Signal} icon={<span>{Variables?.Market_Signal}</span>} /></li>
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
export default BringingTheME;