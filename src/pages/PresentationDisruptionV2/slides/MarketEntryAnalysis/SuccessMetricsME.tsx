import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
const SuccessMetricsME = ({ Variables }) => {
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
                                KPI 1
                             </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.KPI_1} icon={<span>{Variables?.KPI_1}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle} >
                                KPI 2
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.KPI_2} icon={<span>{Variables?.KPI_2}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}  > 
                                KPI 3
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.KPI_3} icon={<span>{Variables?.KPI_3}</span>} /></li>
                                </ul>
                            </h4>
                        </div>
                    </div>
                    <div className={`${Styles.ChildBox}`}>
                        <div className={`${Styles.ChildBoxBulletContainer} d-flex `} >
                            <h3 className={Styles.ChildBoxTitle}  >
                                KPI 4
                            </h3>
                            <h4>
                                <ul>
                                    <li><TooltipCustom content={Variables?.KPI_4} icon={<span>{Variables?.KPI_4}</span>} /></li>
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
export default SuccessMetricsME;