import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const CulturalConsiderationsME = ({ Variables }) => {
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
                                Local Norm
                             </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Local_Norm} icon={<span>{Variables?.Local_Norm}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >
                                Cultural Sensitivity
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Cultural_Sensitivity} icon={<span>{Variables?.Cultural_Sensitivity}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}  style={{padding:'0'}}> 
                                Localization Strategy
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Localization_Strategy} icon={<span>{Variables?.Localization_Strategy}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}  >
                                Success Signal
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Success_Signal} icon={<span>{Variables?.Success_Signal}</span>} /></li>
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
export default CulturalConsiderationsME;