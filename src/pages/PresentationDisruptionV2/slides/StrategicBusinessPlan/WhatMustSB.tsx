import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const WhatMustSB = ({ Variables }) => {
    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainerInBoxes} ${Styles.WeatherAndClimate} ${Styles.WhatMustSB}   ${Styles.thestretegic}  ${Styles.AutomatingWhat}  ${Styles.MarketingStrategy} ${Styles.ConclusionAndStrategic}`}>
                <div className={Styles.ChildBoxWrap}>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <div className={Styles.count}>
                                <h3>1</h3>
                            </div>
                            <h3 className={Styles.ChildBoxTitle} >
                            Factor 1
                             </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Factor_1} icon={<span>{Variables?.Factor_1}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <div className={Styles.count}>
                                <h3>2</h3>
                            </div>
                            <h3 className={Styles.ChildBoxTitle} >
                            Factor 2
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Factor_2} icon={<span>{Variables?.Factor_2}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <div className={Styles.count}>
                                <h3>3</h3>
                            </div>
                            <h3 className={Styles.ChildBoxTitle}  > 
                            Factor 3
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Factor_3} icon={<span>{Variables?.Factor_3}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <div className={Styles.count}>
                                <h3>4</h3>
                            </div>
                            <h3 className={Styles.ChildBoxTitle}  >
                            Factor 4
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.Factor_4} icon={<span>{Variables?.Factor_4}</span>} /></li>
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
export default WhatMustSB;